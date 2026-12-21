let jwt = require('jsonwebtoken');
let User = require('../model/RegistrationModel')
const bcrypt = require('bcrypt');
let resedpass = async (req,res)=> {
    let {token} = req.params

    let {newpassword,confirmpassword} = req.body

    if(!newpassword || !confirmpassword){

       return res.status(400).json({
            success: false,
            message: "password problem"
        })

    }

    if( newpassword !== confirmpassword){
        return res.status(400).json({
            success: false,
            message: "password not match"
        })
    }

    let decodetoken =  jwt.verify(token, "drftghesrg")

    let dataemail = await User.findOne({email: decodetoken.email})

    let haspass =  bcrypt.hashSync(newpassword, 10)

    dataemail.password = haspass

    dataemail.save()

    res.status(201).json({
        success: true,
        message: "Done"
    })



}

module.exports = resedpass