import type { NextResponse } from "next/server";
import {
    githubStarConfig,
    grantCookie,
    sealAuthorization,
} from "./authorization";

type Config = NonNullable<ReturnType<typeof githubStarConfig>>;

export type GitHubGrant = {
    token: string;
    expiresAt: number;
    refreshToken?: string;
    refreshExpiresAt?: number;
};

export function parseGrant(data: unknown): GitHubGrant | null {
    if (!data || typeof data !== "object") return null;

    const fields = data as Record<string, unknown>;
    if (
        typeof fields.token !== "string" ||
        !fields.token.startsWith("ghu_") ||
        typeof fields.expiresAt !== "number" ||
        !Number.isFinite(fields.expiresAt)
    )
        return null;

    return {
        token: fields.token,
        expiresAt: fields.expiresAt,
        refreshToken:
            typeof fields.refreshToken === "string" &&
            fields.refreshToken.startsWith("ghr_")
                ? fields.refreshToken
                : undefined,
        refreshExpiresAt:
            typeof fields.refreshExpiresAt === "number" &&
            Number.isFinite(fields.refreshExpiresAt)
                ? fields.refreshExpiresAt
                : undefined,
    };
}

export async function exchangeToken(
    config: Config,
    parameters: Record<string, string>,
) {
    const response = await fetch(
        "https://github.com/login/oauth/access_token",
        {
            method: "POST",
            headers: { Accept: "application/json" },
            body: new URLSearchParams({
                client_id: config.clientId,
                client_secret: config.clientSecret,
                ...parameters,
            }),
            cache: "no-store",
            redirect: "error",
            signal: AbortSignal.timeout(5000),
        },
    );
    const data: Record<string, unknown> = await response.json();
    if (!response.ok && response.status !== 400 && response.status !== 401)
        throw new Error("GitHub token exchange failed");
    if (data.error === "bad_refresh_token" || data.error === "expired_token")
        return null;
    if (data.error || !response.ok)
        throw new Error("GitHub rejected the token exchange");

    const now = Date.now();
    if (typeof data.expires_in !== "number" || data.expires_in <= 0)
        throw new Error("GitHub did not return an expiring token");
    const grant = parseGrant({
        token: data.access_token,
        expiresAt: now + Math.min(data.expires_in, 28800) * 1000,
        refreshToken: data.refresh_token,
        refreshExpiresAt:
            typeof data.refresh_token_expires_in === "number"
                ? now + Math.min(data.refresh_token_expires_in, 15897600) * 1000
                : undefined,
    });
    if (!grant) throw new Error("GitHub did not return a valid user token");
    return grant;
}

export async function saveGrant(
    response: NextResponse,
    config: Config,
    sessionId: string,
    grant: GitHubGrant | null,
) {
    const expiresAt =
        grant?.refreshToken && grant.refreshExpiresAt
            ? grant.refreshExpiresAt
            : grant?.expiresAt;
    const maxAge = expiresAt
        ? Math.max(0, Math.floor((expiresAt - Date.now()) / 1000))
        : 0;
    const value = grant
        ? await sealAuthorization(grantCookie, config.key, {
              sessionId,
              ...grant,
          })
        : "";
    response.cookies.set(grantCookie, value, {
        ...config.cookieOptions,
        path: "/api/github-star",
        maxAge,
    });
    return response;
}
