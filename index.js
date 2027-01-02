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

let multer = require('multer')
const alltodocontro = require("./Controllers/AlltodoControllers")
const tododeleted = require("./Controllers/TodoDelete")
const todoupdated = require("./Controllers/TodoUpdate")
const alllowtodo = require("./Controllers/AllLowTodo")
const SeacrhTodoController = require("./Controllers/SearchControo")
const BulkUploadsContr = require("./Controllers/BulkUploadControllers")




const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads');
    },

    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });




app.post("/registration",RegistrationController)
app.post("/otp/verify",otpverifycontroo)
app.post("/login",  LoginController)
app.post('/forgot/password/:email',forgotpassword )
app.post('/resed/password/:token',resedpass )
app.post("/create/todo", middlewaree, upload.single("photo") , Todocontrollers)
app.post('/category', middlewaree , CategoryContr)
app.get('/alltodo', alltodocontro)
app.delete('/delete/:id', tododeleted)
app.post('/update/:id',upload.single("photo") ,todoupdated)
app.post('/alllowtodo',alllowtodo)
app.post('/search',SeacrhTodoController)
app.post('/bulk/upload',upload.single("file"), BulkUploadsContr)


let port = process.env.PORT || 5000

app.listen(port, ()=> {
    console.log("Server Running");
})