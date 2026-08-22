const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  const h = req.headers.authorization;
  const token = h && h.startsWith("Bearer ") ? h.split(" ")[1] : null;
  if (!token)
    return res.status(401).json({ message: "Authentication required." });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

module.exports = authenticateToken;
