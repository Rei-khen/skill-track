const jwt = require("jsonwebtoken")

//fungsi authMiddlware
const authMiddlware = async (req, res, next) =>{
    // 1. kita ambil token dari user
    const token = req.cookies.authMiddlware

    //2. jika tidak ada token maka kirim status 401 ke frondend
    if(!token){
        return res.status(401).json({
            code : 401,
            message : "akses ditolah, silahkan login terlebih dahulu"
        })
    }

    try{
        // 3.verifikasi token user menggunakan secret dari .env
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // 4.simpan data user (userId dan email) ke dalam objek req
        req.user = decoded

        // 5.lanjutkan
        next()

    }catch(err){
        // error handling jika token expire atau dimanipulasi
        res.clearCookie("auth")
        return res.status(401).json({
            code : 401,
            mesage : "sesi anda telah berakhir, silahkan login lagi"
        })
    }
}