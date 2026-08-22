const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../db/db");

function createToken(user) {
  return jwt.sign({ id: user.id, name: user.name }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "10m",
  });
}

async function registerUser({ name, password }) {
  const normalized = name.trim().toLowerCase();
  const existing = await pool.query("SELECT id FROM users WHERE name=$1", [
    normalized,
  ]);
  if (existing.rows.length) {
    const e = new Error("An account with that name already exists.");
    e.status = 409;
    throw e;
  }
  const hash = await bcrypt.hash(password, 12);
  const r = await pool.query(
    "INSERT INTO users (name,password_hash) VALUES ($1,$2) RETURNING id,name",
    [name.trim(), hash],
  );
  const user = r.rows[0];
  return { user, token: createToken(user) };
}

async function loginUser({ name, password }) {
  const normalized = name.trim().toLowerCase();
  const r = await pool.query(
    "SELECT id,name,password_hash FROM users WHERE name=$1",
    [normalized],
  );
  if (!r.rows.length) {
    const e = new Error("Invalid name or password.");
    e.status = 401;
    throw e;
  }
  const user = r.rows[0];
  if (!(await bcrypt.compare(password, user.password_hash))) {
    const e = new Error("Invalid name or password.");
    e.status = 401;
    throw e;
  }
  delete user.password_hash;
  return { user, token: createToken(user) };
}

async function getCurrentUser(id) {
  const r = await pool.query(
    "SELECT id,name,created_at FROM users WHERE id=$1",
    [id],
  );
  if (!r.rows.length) {
    const e = new Error("User not found.");
    e.status = 404;
    throw e;
  }
  return r.rows[0];
}

module.exports = { registerUser, loginUser, getCurrentUser };
