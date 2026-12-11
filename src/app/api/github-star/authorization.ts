import { symmetricDecrypt, symmetricEncrypt } from "better-auth/crypto";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

export const grantCookie = "rivunai_github_star";
export const stateCookie = "rivunai_github_star_state";

export function githubStarConfig() {
    const {
        GITHUB_STAR_CLIENT_ID,
        GITHUB_STAR_CLIENT_SECRET,
        BETTER_AUTH_URL,
        BETTER_AUTH_SECRET,
    } = process.env;
    if (
        !GITHUB_STAR_CLIENT_ID ||
        !GITHUB_STAR_CLIENT_SECRET ||
        !BETTER_AUTH_URL ||
        !BETTER_AUTH_SECRET
    )
        return null;

    const callback = new URL("/api/github-star/callback", BETTER_AUTH_URL);
    return {
        clientId: GITHUB_STAR_CLIENT_ID,
        clientSecret: GITHUB_STAR_CLIENT_SECRET,
        callback,
        key: BETTER_AUTH_SECRET,
        cookieOptions: {
            httpOnly: true,
            sameSite: "lax" as const,
            secure: callback.protocol === "https:",
        },
    };
}

export async function readAuthorization(
    request: NextRequest,
    name: string,
    key: string,
): Promise<Record<string, unknown> | null> {
    const value = request.cookies.get(name)?.value;
    if (!value) return null;

    try {
        // Cookie-specific authenticated encryption keys prevent token/state substitution.
        const data: unknown = JSON.parse(
            await symmetricDecrypt({ key: `${key}:${name}`, data: value }),
        );
        return data && typeof data === "object"
            ? (data as Record<string, unknown>)
            : null;
    } catch {
        return null;
    }
}

export function sealAuthorization(
    name: string,
    key: string,
    data: Record<string, unknown>,
) {
    return symmetricEncrypt({
        key: `${key}:${name}`,
        data: JSON.stringify(data),
    });
}

export async function getSessionId(request: NextRequest) {
    const session = await auth.api.getSession({ headers: request.headers });
    return session?.session.id;
}
