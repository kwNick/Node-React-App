const s = require("../services/taskService");

async function getTasks(req, res) {
  try {
    res.json(await s.getTasks(req.user.id));
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to get tasks." });
  }
}

async function getTask(req, res) {
  try {
    const t = await s.getTaskById(req.user.id, req.params.id);
    if (!t) return res.status(404).json({ message: "Task not found." });
    res.json(t);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to get task." });
  }
}

async function createTask(req, res) {
  try {
    if (!req.body.name?.trim())
      return res.status(400).json({ message: "Task name is required." });

    res.status(201).json(await s.createTask(req.user.id, req.body));
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to create task." });
  }
}

async function updateTask(req, res) {
  try {
    const t = await s.updateTask(req.user.id, req.params.id, req.body);

    // if (!t) return res.status(404).json({ message: "Task not found." });

    res.json(t);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to update task." });
  }
}

async function deleteTask(req, res) {
  try {
    // console.log(req.user.id);
    if (!(await s.deleteTask(req.user.id, req.params.id)))
      return res.status(404).json({ message: "Task not found." });

    res.status(204).send();
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to delete task." });
  }
}

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
