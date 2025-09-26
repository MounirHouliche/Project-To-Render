import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const db = new pg.Pool({
    connectionString: process.env.DB_CONN
});

async function seed() {

await db.query(`
    CREATE TABLE IF NOT EXISTS books (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        author TEXT NOT NULL
    )
`);

  // insert test data
await db.query(
    `INSERT INTO books (title, author) VALUES ($1, $2)`,
    ["Harry Potter", "J.K. Rowling"]
);
await db.query(
    `INSERT INTO books (title, author) VALUES ($1, $2)`,
    ["The Hobbit", "J.R.R. Tolkien"]
);
await db.query(
    `INSERT INTO books (title, author) VALUES ($1, $2)`,
    ["1984", "George Orwell"]
);

console.log("Database seeded 🌱");
    await db.end();
}

seed();
