const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("../configs/db");

//ini rahasia jsonwebtoke, di taruh di .env
const jwt_secret = process.env.JWT_SECRET || "ini pesan super rahasia admin";

//fungsi untuk register user
const register = async (req, res) => {
  const { name, email, password } = req.body;
  console.log(name, email, password);
  try {
    const user = await prisma.user.create({
      data: {
        name: name,
        email: email,
        password: password,
      },
    });

    res.status(200).json({
      code: 200,
      message: "data user berhasil ditambahkan",
      data: { name, email, password },
    });
  } catch (err) {
    res.status(500).json({
      code: 500,
      message: "ada kesalahan di sisi server",
      error: err,
    });
  }
};

//export fungsi controller keluar dari fungsi ini
module.exports = { register };
