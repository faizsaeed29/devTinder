const express = require('express');

const app = express();

app.get("/user",(req, res)=>{
    res.send({firstName:"Faiz",lastName:"Saeed"})
})

// app.use('/hello',(req,res)=>{
//     res.send("Hello Faiz");
// })

app.use("/test",(req, res)=>{
    res.send("Testing");
})

// app.use("/",(req,res)=>{
//     res.send("Hello slash")
// })
app.listen(3000, ()=>{
    console.log("Server is successfully listening at port 3000")
})