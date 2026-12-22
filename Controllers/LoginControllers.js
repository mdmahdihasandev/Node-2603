let User = require('../model/RegistrationModel')
let jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
let LoginController = async (req,res)=> {

    let {email,password} = req.body

    if(!email || !password){
      return  res.status(400).json({
            success: false,
            message: "email and password not exxixt"
        })
    }

    let data = await User.findOne({email: email})

    if(!data){
      return  res.status(400).json({
            success: false,
            message: "email nor exxixt"
        })
    }

    let passhash = await bcrypt.compare(password,data.password)

    if(!passhash){
       return res.status(400).json({
            success: false,
            message: "passhash not"
        })
    }

    let accesstoken = jwt.sign({
        name: data.name,
        email: data.email,
        role: data.role
    }, "rthdrth", {expiresIn: "10d"})

   

    res.status(200).json({
        success: true,
        message: "Login Done",
        accesstoken:accesstoken
    })



}

module.exports = LoginController