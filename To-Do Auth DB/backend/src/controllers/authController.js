const s = require("../services/authService");

async function register(req, res) {
  try {
    const { name, password } = req.body;
    if (!name?.trim() || !password)
      return res
        .status(400)
        .json({ message: "Name and password are required." });
    if (password.length < 6)
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters." });
    res.status(201).json(await s.registerUser({ name, password }));
  } catch (e) {
    console.error(e);
    res
      .status(e.status || 500)
      .json({ message: e.status ? e.message : "Failed to register user." });
  }
}

async function login(req, res) {
  try {
    const { name, password } = req.body;
    if (!name?.trim() || !password)
      return res
        .status(400)
        .json({ message: "Name and password are required." });
    res.json(await s.loginUser({ name, password }));
  } catch (e) {
    console.error(e);
    res
      .status(e.status || 500)
      .json({ message: e.status ? e.message : "Failed to log in." });
  }
}

async function me(req, res) {
  try {
    res.json(await s.getCurrentUser(req.user.id));
  } catch (e) {
    console.error(e);
    res
      .status(e.status || 500)
      .json({ message: e.status ? e.message : "Failed to get current user." });
  }
}
module.exports = { register, login, me };
