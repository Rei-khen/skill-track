const express = require('express')
app = express()
const cors = require("cors")

//middleware
app.use(cors())
app.use(express.json())


app.get("/", (req, res) =>{
    res.send("hello world")
})

app.get("/api/tes", (req, res) =>{
    res.json({code : 200, pesan : "ini adalah pesan dari api/tes",})
})

app.listen(3000, ()=>{
    console.log("mendengarkan dari http://localhost:3000")
})