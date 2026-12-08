import { auth } from "@/lib/auth";
import { database } from "@/lib/database";
import registry from "../../../../registry.json";

const componentNames = new Set(registry.items.map(({ name }) => name));

async function getUserId(request: Request) {
    const session = await auth.api.getSession({ headers: request.headers });
    return session?.user.id;
}

/** Keeps only the names of real components. */
function readNames(value: unknown) {
    if (!Array.isArray(value)) return [];
    return value.filter(
        (name): name is string =>
            typeof name === "string" && componentNames.has(name),
    );
}

async function listFavourites(userId: string) {
    const { rows } = await database.query<{ name: string }>(
        `select "name" from "favourite" where "userId" = $1 order by "createdAt"`,
        [userId],
    );
    return Response.json(
        { names: rows.map(({ name }) => name) },
        { headers: { "Cache-Control": "private, no-store" } },
    );
}

export async function GET(request: Request) {
    const userId = await getUserId(request);
    if (!userId) return new Response(null, { status: 401 });
    return listFavourites(userId);
}

export async function POST(request: Request) {
    // Only pages on this site may change favourites.
    const origin = new URL(process.env.BETTER_AUTH_URL ?? request.url).origin;
    if (request.headers.get("origin") !== origin)
        return new Response(null, { status: 403 });

    const userId = await getUserId(request);
    if (!userId) return new Response(null, { status: 401 });

    const body: unknown = await request.json().catch(() => null);
    if (typeof body !== "object" || body === null)
        return new Response(null, { status: 400 });

    const add = readNames("add" in body ? body.add : undefined);
    const remove = readNames("remove" in body ? body.remove : undefined);

    if (add.length) {
        await database.query(
            `insert into "favourite" ("userId", "name")
             select $1, unnest($2::text[])
             on conflict do nothing`,
            [userId, add],
        );
    }
    if (remove.length) {
        await database.query(
            `delete from "favourite" where "userId" = $1 and "name" = any($2::text[])`,
            [userId, remove],
        );
    }
    return listFavourites(userId);
}
