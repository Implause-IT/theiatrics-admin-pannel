const bcrypt = require("bcrypt");
const Admin = require("../models/adminSchemaModel");
const { generateToken } = require("../utils/authUtils");

async function Login(req, res) {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email: email });

    if (!admin) throw new Error("Admin not found");

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) throw new Error("Invalid password");

    const token = await generateToken(admin);

    res.status(200).send({ email: admin.email, token: token });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Invalid credentials", error: error.message });
  }
}

module.exports = { Login };
