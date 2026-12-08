import { Pool } from "pg";

export const database = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
});

// A dropped idle connection must not stop the server.
database.on("error", (error) => {
    console.error("Database connection lost:", error.message);
});
