require("dotenv").config()
let express = require('express')
const ConfigMongodb = require("./Config/Config")
const RegistrationController = require("./Controllers/RegistrationControllers")
const LoginController = require("./Controllers/LoginControllers")
const middlewaree = require("./middleware/TokenMiddleware")
const Todocontrollers = require("./Controllers/TodoController")
const otpverifycontroo = require("./Controllers/OtpVerifyController")
const forgotpassword = require("./Controllers/forgotpasswordControllers")
const resedpass = require("./Controllers/resedpasspord")
const CategoryContr = require("./Controllers/CaregoryControll")


let app = express()
app.use(express.json())

ConfigMongodb()



app.post("/registration",RegistrationController)
app.post("/otp/verify",otpverifycontroo)
app.post("/login",  LoginController)
app.post('/forgot/password/:email',forgotpassword )
app.post('/resed/password/:token',resedpass )
app.post("/create/todo", middlewaree , Todocontrollers)
app.post('/category', middlewaree , CategoryContr)




let port = process.env.PORT || 5000

app.listen(port, ()=> {
    console.log("Server Running");
})