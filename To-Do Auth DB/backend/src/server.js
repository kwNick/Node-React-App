require("dotenv").config();
// console.log("DATABASE_URL:", process.env.DATABASE_URL);

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const pool = require("./db/db");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));

app.use(express.json());

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: "error", database: "disconnected" });
  }
});

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found." }));

async function start() {
  try {
    await pool.query(
      fs.readFileSync(path.join(__dirname, "..", "schema.sql"), "utf8"),
    );

    app.listen(PORT, "0.0.0.0", () =>
      console.log(`Todo API running on http://localhost:${PORT}`),
    );
  } catch (e) {
    console.error("Failed to start server:", e);
    process.exit(1);
  }
}
start();
