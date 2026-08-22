const express = require("express");
const c = require("../controllers/taskController");
const auth = require("../middleware/authMiddleware");
const r = express.Router();

r.use(auth);

r.get("/", c.getTasks);
r.get("/:id", c.getTask);
r.post("/", c.createTask);
r.put("/:id", c.updateTask);
r.delete("/:id", c.deleteTask);

module.exports = r;
