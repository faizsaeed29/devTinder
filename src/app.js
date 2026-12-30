const express = require("express");
const connectDb = require("./config/database");

const app = express();

connectDb()
  .then(() => {
    console.log("Database connection established...");
    app.listen(3000, () => {
      console.log("Server is successfully listening at port 3000");
    });
  })
  .catch((err) => console.error(err));
