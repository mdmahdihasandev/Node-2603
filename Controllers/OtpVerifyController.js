let User = require('../model/RegistrationModel')
let otpverifycontroo = async (req,res)=> {

    let {otp} = req.body

    let otpdata = await User.findOne({otp: otp})

    if(otpdata){
        await User.findOneAndUpdate({otp:otp}, {verify: true, otp: ""})

        res.status(200).json({
            success: true,
            message: "Verify Done"
        })

    }else{
        res.status(400).json({
            success: false,
            message: "Not Verify"
        })
    }


}

module.exports = otpverifycontroo