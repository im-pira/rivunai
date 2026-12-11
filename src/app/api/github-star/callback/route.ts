import { NextRequest, NextResponse } from "next/server";
import {
    getSessionId,
    githubStarConfig,
    readAuthorization,
    stateCookie,
} from "../authorization";
import { exchangeToken, saveGrant } from "../github-token";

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
        const grant = await exchangeToken(config, {
            redirect_uri: config.callback.href,
            code,
            code_verifier: authorization.verifier,
        });
        if (!grant) return finish("error");

        return await saveGrant(finish("connected"), config, sessionId, grant);
    } catch {
        return finish("error");
    }
}
