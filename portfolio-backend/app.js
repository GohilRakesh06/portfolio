require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./config/database");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/skills", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM skills");
  res.json(rows);
});

db.authenticate()
  .then(() => console.log("Database connected"))
  .catch(err => console.error("DB error:", err));

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
