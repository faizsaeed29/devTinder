const express = require("express");
const { adminAuth, userAuth } = require("./middlewares/auth.js");

const app = express();

// app.get("/user/:userId/:password",(req, res)=>{
//     console.log(req.query);
//     console.log(req.params)
//     res.send({firstName:"Faiz",lastName:"Saeed"})
// })

// // app.use('/hello',(req,res)=>{
// //     res.send("Hello Faiz");
// // })

// app.use("/test",(req, res)=>{
//     res.send("Testing");
// })

// // app.use("/",(req,res)=>{
// //     res.send("Hello slash")
// // })

// app.use("/user", [
//   (req, res, next) => {
//     console.log("1st route handler");
//     next();
//     // res.send("1st Response");
//   },
//   (req, res) => {
//     res.send("2nd Response");
//   },
// ]);

app.use("/admin", adminAuth);

app.get("/admin/getAllData", (req, res) => {
  res.send("Admin All data");
});

app.get("/user", userAuth, (req, res, next) => {
//   res.send("User data sent");
throw new Error("abcd")
});

app.use("/", (err, req, res, next) => {
  if (err) {
    res.status(500).send("Something went wrong");
  }
});

app.listen(3000, () => {
  console.log("Server is successfully listening at port 3000");
});
