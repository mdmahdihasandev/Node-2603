let User = require('../model/RegistrationModel')
const bcrypt = require('bcrypt');
const nodemailer = require("nodemailer");
const otpGenerator = require('otp-generator')


let RegistrationController = async (req,res)=> {


    const transporter = nodemailer.createTransport({
      service: "gmail",
      port: 587,
      secure: false,
      auth: {
        user: "mahdihasansojip@gmail.com",
        pass: "emjwjapptdlnpxcx",
      },
    });



    let {name, email, password, confirmpassword, terms, role} = req.body

    let error = {}

    if(!name){
        error.name = "pleas inter your Name"
    }
    if(!email){
        error.email = "pleas inter your email"
    }
    if(!password){
        error.password = "pleas inter your password"
    }
    if(!confirmpassword){
        error.confirmpassword = "pleas inter your Confirmpassword"
    }

    if( password && confirmpassword &&  password !== confirmpassword){
        error.confirmpassword = "password is not match"
    }


    if(terms != true){
        error.terms = "pleas Click hear"
    }

    if(Object.keys(error).length > 0){
        return res.status(400).json({
            success: false,
            error
        })
    }

    try {

          let passhash = await bcrypt.hashSync(password,10)



          let otp = otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false , lowerCaseAlphabets: false});
          console.log(otp);

    await User.create({
        name,
        email,
        password: passhash,
        terms,
        otp,
        role
    })

   


    try {
  const info = await transporter.sendMail({
    from: '"Example Team"', // sender address
    to: email,
    subject: "Hello", // subject line
    text: "Hello world?", // plain text body
    html: `<a href='http:\\localhost:5000/'>${otp}</a>`, // HTML body
  });

  console.log("Message sent: %s", info.messageId);
  // Preview URL is only available when using an Ethereal test account
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
  console.error("Error while sending mail:", err);
}

    res.status(201).json({
        success: true,
        message: "Registration Done"
    })

        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration Failerd"
        })
    }

  

}

module.exports = RegistrationController