let jwt = require('jsonwebtoken');
let middlewaree =  (req,res,next)=> {
    let token = req.headers.authorization

    if(!token){
       return res.status(400).json({
            success: false,
            message: "token iss not defind"
        })
    }

    let decode =  jwt.verify(token , "rthdrth")


    if(decode.role != "admin"){
       return res.status(400).json({
            success: false,
            message: "verify not"
        })
    }else{
        next()
    }

    res.status(200).json({
        success: true,
        message: "verify done"
    })




    }

    module.exports = middlewaree