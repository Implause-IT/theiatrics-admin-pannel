const mongoose = require("mongoose");
require("dotenv").config();

const DATABASE_URL = process.env.DATABASE_URL;

async function connectToDatabase() {
  try {
    await mongoose.connect(DATABASE_URL);
    console.log("Connection successfull to database");
  } catch (error) {
    console.error("Couldn't connect to Database", error);
  }
}
module.exports = connectToDatabase;
