const express = require("express")
const app = express()
require("dotenv").config()
const PORT = process.env.PORT
const mongoose = require("mongoose")

mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Db Connected"); 
}).catch(err=>{
    console.log(err);
})

app.get("",(req,resp)=>{
    resp.send("NODE API - for ECommerce Web")
})

app.listen(PORT,()=>{
    console.log(`Server Is Rumming On Port ${PORT}`);
})