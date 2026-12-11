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

const options = { headers: { "Cache-Control": "no-store" } };

function reply(status: string, code = 200) {
    return NextResponse.json({ status }, { ...options, status: code });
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

    const grant = await readAuthorization(request, grantCookie, config.key);
    if (
        grant?.sessionId !== sessionId ||
        typeof grant.token !== "string" ||
        typeof grant.expiresAt !== "number" ||
        grant.expiresAt <= Date.now()
    ) {
        return reply("connect", 403);
    }

    try {
        const response = await fetch(
            `https://api.github.com/user/starred/${githubRepository}`,
            {
                method,
                headers: {
                    Accept: "application/vnd.github+json",
                    Authorization: `Bearer ${grant.token}`,
                    "X-GitHub-Api-Version": "2026-03-10",
                    ...(method === "PUT" ? { "Content-Length": "0" } : {}),
                },
                cache: "no-store",
                redirect: "error",
                signal: AbortSignal.timeout(5000),
            },
        );

        if (response.status === 204)
            return reply(method === "DELETE" ? "unstarred" : "starred");
        if (method === "GET" && response.status === 404)
            return reply("unstarred");
        if (response.status === 401) {
            const result = reply("connect", 403);
            result.cookies.set(grantCookie, "", {
                ...config.cookieOptions,
                path: "/api/github-star",
                maxAge: 0,
            });
            return result;
        }
        if (
            response.status === 403 &&
            response.headers.get("x-ratelimit-remaining") !== "0" &&
            !response.headers.has("retry-after")
        ) {
            return reply("permission", 403);
        }
        return reply("error", 502);
    } catch {
        return reply("error", 502);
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
