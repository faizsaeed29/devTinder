const express = require('express');

const app = express();

app.use('/hello',(req,res)=>{
    res.send("Hello 123");
})

app.use("/test",(req, res)=>{
    res.send("Testing");
})
app.listen(3000, ()=>{
    console.log("Server is successfully listening at port 3000")
})