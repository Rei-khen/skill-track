const express = require('express')
app = express()
const cors = require("cors")
const prisma = require("./configs/db")
const cookieParser = require('cookie-parser')

//dotenv
require("dotenv").config()

//middleware
app.use(cors())
app.use(express.json())
app.use(cookieParser())

//import routes
const authRoutes = require("./routes/authRoutes")

app.get("/", (req, res) =>{
    res.send("hello world")
})

app.get("/api/tes", (req, res) =>{
    res.json({code : 200, pesan : "ini adalah pesan dari api/tes",})
})

app.get("/data", async (req, res)=>{
    try{
        const data = await prisma.user.findMany()
        res.send(data)
    }catch(err){
        console.log(err)
    }
})

app.use('/api/auth',authRoutes)

app.listen(3000, ()=>{
    console.log("mendengarkan dari http://localhost:3000")
})