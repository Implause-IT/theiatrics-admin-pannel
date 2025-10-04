const jwt = require("jsonwebtoken");
require("dotenv").config();

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized: Missing token" });
  }

  const [bearer, token] = authHeader.split(" ");
  if (bearer !== "Bearer" || !token) {
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }

  jwt.verify(token, process.env.JWT_SECRET_KEY, (err, admin) => {
    if (err)
      return res.status(401).json({ message: "Forbidden: Invalid token" });
    req.admin = admin;
    next();
  });
}

module.exports = { authenticateToken };
