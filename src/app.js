const express = require('express');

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

app.use("/user",[(req, res, next)=>{
    console.log("1st route handler");
    next();
    // res.send("1st Response");
},
(req, res)=>{
    res.send("2nd Response");
}])

app.listen(3000, ()=>{
    console.log("Server is successfully listening at port 3000")
})