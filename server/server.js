import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pg from "pg";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const db = new pg.Pool({
    connectionString: process.env.DB_CONN
});

// root route
app.get("/", (req, res) => {
    res.status(200).json("You’re looking at my root route. How rude!");
});

// get all books
app.get("/books", async (req, res) => {
try {
    const result = await db.query("SELECT * FROM books ORDER BY id");
    res.json(result.rows);
} catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
}
});

// insert a new book
app.post("/books", async (req, res) => {
try {
    const { title, author } = req.body;
    const result = await db.query(
      "INSERT INTO books (title, author) VALUES ($1, $2) RETURNING *",
    [title, author]
    );
    res.status(201).json(result.rows[0]);
} catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
}
});

app.listen(8080, () => {
    console.log("Server started on http://localhost:8080");
});
