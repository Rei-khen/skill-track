const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("../configs/db");

//ini rahasia jsonwebtoke, di taruh di .env
const jwt_secret = process.env.JWT_SECRET || "ini pesan super rahasia admin";

//fungsi untuk register user
const register = async (req, res) => {
  //ini variabel untuk datanya
  const { name, email, password } = req.body;

  console.log(name, email, password);

  //validasi input user (data tidak boleh kosong)
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ status: 400, message: "semua data harus diisi" });
  }

  //prosess input data user
  try {
    //kita hash dulu password user
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        name: name,
        email: email,
        password: hashedPassword,
      },
    });

    res
      .status(200)
      .json({
        code: 200,
        message: "user baru berhsil ditambahkan",
        data: { id: newUser.id, name: newUser.name, email: newUser.email },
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
