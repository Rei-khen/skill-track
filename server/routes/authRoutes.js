const express = require("express")
const router = express.Router()
const authController = require("../controllers/authController")

//testing
router.post('/register', authController.register)

module.exports = router