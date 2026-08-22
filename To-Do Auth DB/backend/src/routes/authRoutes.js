const express = require("express");
const c = require("../controllers/authController");
const auth = require("../middleware/authMiddleware");
const r = express.Router();

r.post("/register", c.register);
r.post("/login", c.login);
r.get("/me", auth, c.me);

module.exports = r;
