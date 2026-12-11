import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { githubRepository } from "@/lib/github-repository";
import {
    getSessionId,
    githubStarConfig,
    grantCookie,
    readAuthorization,
    sealAuthorization,
    stateCookie,
} from "./authorization";
import {
    exchangeToken,
    parseGrant,
    saveGrant,
    type GitHubGrant,
} from "./github-token";

const options = { headers: { "Cache-Control": "no-store" } };

function reply(status: string, code = 200) {
    return NextResponse.json({ status }, { ...options, status: code });
}

async function repositoryInstallation(token: string) {
    const [owner] = githubRepository.split("/");
    const headers = {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2026-03-10",
    };
    const github = (path: string) =>
        fetch(`https://api.github.com${path}`, {
            headers,
            cache: "no-store",
            redirect: "error",
            signal: AbortSignal.timeout(2500),
        });

    try {
        const [user, installations] = await Promise.all([
            github("/user"),
            github("/user/installations?per_page=100"),
        ]);
        if (
            !user.ok ||
            !installations.ok ||
            (await user.json()).login !== owner
        )
            return "unknown";

        const { installations: entries } = await installations.json();
        const installation = entries.find(
            (entry: { account?: { login?: string } }) =>
                entry.account?.login === owner,
        );
        if (!installation)
            return installations.headers.has("link") ? "unknown" : "missing";
        if (installation.suspended_at) return "suspended";

        const repositories = await github(
            `/user/installations/${installation.id}/repositories?per_page=100`,
        );
        if (!repositories.ok) return "unknown";
        const { repositories: entriesForUser } = await repositories.json();
        if (
            entriesForUser.some(
                (entry: { full_name?: string }) =>
                    entry.full_name === githubRepository,
            )
        )
            return "available";
        return repositories.headers.has("link")
            ? "unknown"
            : "repository-excluded";
    } catch {
        return "unknown";
    }
}

async function star(request: NextRequest, method: "GET" | "PUT" | "DELETE") {
    const config = githubStarConfig();
    if (!config) return reply("not-configured", 503);
    if (
        method !== "GET" &&
        request.headers.get("origin") !== config.callback.origin
    )
        return reply("forbidden", 403);

    const sessionId = await getSessionId(request);
    if (!sessionId) return reply("sign-in", 401);

    const stored = await readAuthorization(request, grantCookie, config.key);
    const original =
        stored?.sessionId === sessionId ? parseGrant(stored) : null;
    if (!original) return reply("connect", 403);

    function upstream(token: string) {
        return fetch(
            `https://api.github.com/user/starred/${githubRepository}`,
            {
                method,
                headers: {
                    Accept: "application/vnd.github+json",
                    Authorization: `Bearer ${token}`,
                    "X-GitHub-Api-Version": "2026-03-10",
                    ...(method === "PUT" ? { "Content-Length": "0" } : {}),
                },
                cache: "no-store",
                redirect: "error",
                signal: AbortSignal.timeout(5000),
            },
        );
    }

    let grant: GitHubGrant | null = original;
    const finish = async (status: string, code = 200) => {
        const result = reply(status, code);
        return grant !== original
            ? saveGrant(result, config, sessionId, grant)
            : result;
    };

    try {
        let response =
            grant.expiresAt > Date.now() ? await upstream(grant.token) : null;

        if (!response || response.status === 401) {
            grant =
                original.refreshToken &&
                (original.refreshExpiresAt ?? 0) > Date.now()
                    ? await exchangeToken(config, {
                          grant_type: "refresh_token",
                          refresh_token: original.refreshToken,
                      })
                    : null;
            if (!grant) return await finish("connect", 403);
            response = await upstream(grant.token);
        }

        if (response.status === 204)
            return await finish(method === "DELETE" ? "unstarred" : "starred");
        if (method === "GET" && response.status === 404)
            return await finish("unstarred");
        if (response.status === 401) {
            grant = null;
            return await finish("connect", 403);
        }

        const rateLimited =
            response.status === 429 ||
            response.headers.get("x-ratelimit-remaining") === "0" ||
            response.headers.has("retry-after");
        if (rateLimited) return await finish("rate-limited", 429);

        if (response.status === 403 || response.status === 404) {
            const installation = await repositoryInstallation(grant.token);
            console.warn("GitHub denied the Rivunai star request", {
                method,
                status: response.status,
                installation,
                requiredPermissions: response.headers.get(
                    "x-accepted-github-permissions",
                ),
                requestId: response.headers.get("x-github-request-id"),
            });
            const needsSetup = [
                "missing",
                "suspended",
                "repository-excluded",
            ].includes(installation);
            return await finish(needsSetup ? "setup" : "permission", 403);
        }

        return await finish("error", 502);
    } catch {
        return await finish("error", 502);
    }
}

export function GET(request: NextRequest) {
    return star(request, "GET");
}
export function PUT(request: NextRequest) {
    return star(request, "PUT");
}
export function DELETE(request: NextRequest) {
    return star(request, "DELETE");
}

export async function POST(request: NextRequest) {
    const config = githubStarConfig();
    if (!config) return reply("not-configured", 503);
    if (request.headers.get("origin") !== config.callback.origin)
        return reply("forbidden", 403);

    const sessionId = await getSessionId(request);
    if (!sessionId) return reply("sign-in", 401);

    const state = randomBytes(32).toString("base64url");
    const verifier = randomBytes(32).toString("base64url");
    const url = new URL("https://github.com/login/oauth/authorize");
    url.search = new URLSearchParams({
        client_id: config.clientId,
        redirect_uri: config.callback.href,
        state,
        code_challenge: createHash("sha256")
            .update(verifier)
            .digest("base64url"),
        code_challenge_method: "S256",
        scope: "offline_access",
    }).toString();

    const maxAge = 600;
    const result = NextResponse.json(
        { status: "authorize", url: url.href },
        options,
    );
    result.cookies.set(
        stateCookie,
        await sealAuthorization(stateCookie, config.key, {
            sessionId,
            state,
            verifier,
            expiresAt: Date.now() + maxAge * 1000,
        }),
        { ...config.cookieOptions, path: config.callback.pathname, maxAge },
    );
    return result;
}
