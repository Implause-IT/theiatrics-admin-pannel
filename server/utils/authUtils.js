const jwt = require("jsonwebtoken");
require("dotenv").config();

function generateToken(admin) {
  const payload = {
    email: admin.email,
  };

  return jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: "8h" });
}

module.exports = { generateToken };
