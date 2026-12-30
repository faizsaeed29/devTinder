const express = require("express");
const connectDb = require("./config/database");
const User = require("./models/user");

const app = express();

app.post("/signup", async (req, res) => {
  const userObj = {
    first_name: "Faiz",
    last_name: "Saeed",
    email: "faizsaeed.29@gmail.com",
    password: "faiz@123",
  };

  //Creating new instance of user model
  const user = new User(userObj);

  try {
    await user.save();

    res.send("User added successfully");
    
  } catch (err) {
    res.status(400).send("Error saving the user:" + err.message);
  }
});

connectDb()
  .then(() => {
    console.log("Database connection established...");
    app.listen(3000, () => {
      console.log("Server is successfully listening at port 3000");
    });
  })
  .catch((err) => console.error(err));
