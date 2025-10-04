require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    mongoose.connect(process.env.DBURL);
    console.log("Database Connected successfully...");
  } catch (e) {
    console.log(e);
  }
};

module.exports = connectDB;
