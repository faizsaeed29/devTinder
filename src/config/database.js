const mongoose = require("mongoose");

const connectDb = async () => {
  await mongoose.connect(
    "mongodb+srv://faizsaeed29_db_user:9HiyOZxE8oMLvXCR@cluster0.msfpp4y.mongodb.net/devTinder",
  );
};

module.exports = connectDb;
