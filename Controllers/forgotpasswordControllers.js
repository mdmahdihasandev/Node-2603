let User = require('../model/RegistrationModel')
let jwt = require('jsonwebtoken');
const nodemailer = require("nodemailer");
let forgotpassword = async (req,res)=>{


    const transporter = nodemailer.createTransport({
      service: "gmail",
      port: 587,
      secure: false,
      auth: {
        user: "mahdihasansojip@gmail.com",
        pass: "emjwjapptdlnpxcx",
      },
    });


    let {email} = req.params

    if(!email){
      return res.status(400).json({
        success: false,
        message: "Please Enter Your Email"
      })
    }

    let exixsting = await User.findOne({email:email})

    if(!exixsting){
       return res.status(400).json({
            success: false,
            message: "email nor found"
        })
    }

    let token =  jwt.sign({
        email: exixsting.email
        
    }, "drftghesrg", {expiresIn: "5d"})


        try {
      const info = await transporter.sendMail({
        from: '"Example Team"', 
        to: email,
        subject: "Hello", // subject line
        text: "Hello world?", // plain text body
        html: `<a href="http://localhost:5173/reset/${token}">reset</a>`, // HTML body
      });
    
      console.log("Message sent: %s", info.messageId);
      // Preview URL is only available when using an Ethereal test account
      console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));

      res.status(200).json({
        success: true,
        message: "Pleas Check Your Email"
      })

    } catch (err) {
      console.error("Error while sending mail:", err);
    }
    



}

module.exports = forgotpassword