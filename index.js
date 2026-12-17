require("dotenv").config()
let express = require('express')
const ConfigMongodb = require("./Config/Config")
const RegistrationController = require("./Controllers/RegistrationControllers")
const LoginController = require("./Controllers/LoginControllers")
const middlewaree = require("./middleware/TokenMiddleware")
const Todocontrollers = require("./Controllers/TodoController")
const otpverifycontroo = require("./Controllers/OtpVerifyController")

let app = express()
app.use(express.json())

ConfigMongodb()



app.post("/registration",RegistrationController)
app.post("/otp/verify",otpverifycontroo)
app.post("/login",   middlewaree, LoginController)
app.post("/todo", Todocontrollers)



let port = process.env.PORT || 5000

app.listen(port, ()=> {
    console.log("Server Running");
})