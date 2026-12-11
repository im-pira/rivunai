import { NextRequest, NextResponse } from "next/server";
import {
    getSessionId,
    githubStarConfig,
    grantCookie,
    readAuthorization,
    sealAuthorization,
    stateCookie,
} from "../authorization";

export async function GET(request: NextRequest) {
    const config = githubStarConfig();
    if (!config) return new NextResponse(null, { status: 503 });

    const finish = (status: string) => {
        const result = NextResponse.redirect(
            new URL(`/?github-star=${status}`, config.callback),
            { headers: { "Cache-Control": "no-store" } },
        );
        result.cookies.set(stateCookie, "", {
            ...config.cookieOptions,
            path: config.callback.pathname,
            maxAge: 0,
        });
        return result;
    };

    const authorization = await readAuthorization(
        request,
        stateCookie,
        config.key,
    );
    const sessionId = await getSessionId(request);
    const { searchParams } = request.nextUrl;
    if (
        !sessionId ||
        authorization?.sessionId !== sessionId ||
        typeof authorization.state !== "string" ||
        authorization.state !== searchParams.get("state") ||
        typeof authorization.verifier !== "string" ||
        typeof authorization.expiresAt !== "number" ||
        authorization.expiresAt <= Date.now()
    ) {
        return finish("error");
    }

    if (searchParams.get("error") === "access_denied")
        return finish("cancelled");
    const code = searchParams.get("code");
    if (!code) return finish("error");

    try {
        const response = await fetch(
            "https://github.com/login/oauth/access_token",
            {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new URLSearchParams({
                    client_id: config.clientId,
                    client_secret: config.clientSecret,
                    redirect_uri: config.callback.href,
                    code,
                    code_verifier: authorization.verifier,
                }),
                cache: "no-store",
                redirect: "error",
                signal: AbortSignal.timeout(5000),
            },
        );
        const data = await response.json();
        if (
            !response.ok ||
            typeof data?.access_token !== "string" ||
            !data.access_token.startsWith("ghu_")
        )
            return finish("error");

        const maxAge = Math.min(
            typeof data.expires_in === "number" ? data.expires_in : 0,
            28800,
        );
        if (maxAge <= 0) return finish("error");
        const result = finish("connected");
        result.cookies.set(
            grantCookie,
            await sealAuthorization(grantCookie, config.key, {
                sessionId,
                token: data.access_token,
                expiresAt: Date.now() + maxAge * 1000,
            }),
            { ...config.cookieOptions, path: "/api/github-star", maxAge },
        );
        return result;
    } catch {
        return finish("error");
    }
}
