const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const prisma = require("../configs/db")

//ini rahasia jsonwebtoke, di taruh di .env
const jwt_secret = process.env.JWT_SECRET || "ini pesan super rahasia admin"

//fungsi untuk register user
const register = async (req, res) =>{
    const {name, email, password} = req.body
    console.log(name, email, password)
    try{
        res.json({
            data : {
                name, email, password
            }
        })
    }catch(err){
        res.json({
            message : "error",
            error : err
        })
    }
}

//export fungsi controller keluar dari fungsi ini
module.exports = {register}