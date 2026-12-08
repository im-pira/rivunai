import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { database } from "./database";

// Rivunai never calls GitHub or Google for a user, so their tokens are not kept.
const noProviderTokens = {
    accessToken: null,
    refreshToken: null,
    idToken: null,
    accessTokenExpiresAt: null,
    refreshTokenExpiresAt: null,
};

export const auth = betterAuth({
    database,
    baseURL: process.env.BETTER_AUTH_URL,
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID ?? "",
            clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "",
            // The public profile needs no scope; this adds the email address.
            disableDefaultScope: true,
            scope: ["user:email"],
        },
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID ?? "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
            prompt: "select_account",
            includeGrantedScopes: false,
        },
    },
    user: { deleteUser: { enabled: true } },
    databaseHooks: {
        account: {
            create: {
                before: async (account) => ({
                    data: { ...account, ...noProviderTokens },
                }),
            },
            update: {
                before: async (account) => ({
                    data: { ...account, ...noProviderTokens },
                }),
            },
        },
        session: {
            create: {
                before: async (session) => ({
                    data: { ...session, ipAddress: null, userAgent: null },
                }),
            },
        },
    },
    // Where a failed sign in lands if its own return address is lost.
    onAPIError: {
        errorURL: `${process.env.BETTER_AUTH_URL ?? ""}/?signin=error`,
    },
    telemetry: { enabled: false },
    plugins: [nextCookies()],
});
