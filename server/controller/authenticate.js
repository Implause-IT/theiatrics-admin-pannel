const Admin = require("../models/adminSchemaModel");

async function getAdmin(req, res) {
  try {
    const admin = await Admin.findOne({ email: req.admin.email });
    if (!admin) return res.status(404).json({ message: "Admin not found" });
    res.send(admin.email);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
}

module.exports = { getAdmin };
