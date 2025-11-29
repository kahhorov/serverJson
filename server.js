import express from "express";
import cors from "cors";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: "GET,POST,DELETE",
  })
);

app.use(express.json());

// DB
const adapter = new JSONFile("db.json");
const db = new Low(adapter, { jobs: [] });
await db.read();

// GET
app.get("/:collection", (req, res) => {
  const { collection } = req.params;
  res.json(db.data[collection] || []);
});

// POST
app.post("/:collection", async (req, res) => {
  const { collection } = req.params;
  db.data[collection] ||= [];
  const item = { id: Date.now(), ...req.body };
  db.data[collection].push(item);
  await db.write();
  res.json(item);
});

// DELETE
app.delete("/:collection/:id", async (req, res) => {
  const { collection, id } = req.params;
  db.data[collection] ||= [];
  db.data[collection] = db.data[collection].filter((x) => x.id != id);
  await db.write();
  res.json({ status: "deleted" });
});

const PORT = 5000;
app.listen(PORT, () => console.log("Server running on port", PORT));
