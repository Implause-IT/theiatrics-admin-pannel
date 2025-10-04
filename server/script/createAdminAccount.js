const bcrypt = require("bcrypt");
const Admin = require("../models/adminSchemaModel");
async function createAdminAccount() {
  try {
    const result = await Admin.findOne({ email: "ADMIN_ID" });
    if (result) {
      console.log("Already admin exist");
    } else {
      let user = Admin();
      user.email = "ADMIN_ID";
      user.password = await bcrypt.hash("ADMIN_PASSWORD", 10);
      // await user.save();
      // console.log("Admin created successfully");
    }
  } catch (error) {
    console.error(error.message);
  }
}

module.exports = createAdminAccount;
