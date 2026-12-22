let mongoose = require('mongoose')
let {Schema} = mongoose

let RegistrationSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 5,
        maxlength: 100
    },
    terms: {
        type: Boolean,
        required: true,
        default: false
    },

    otp:{
        type: String,
        required: true
    },

    verify: {
        type: Boolean,
        default: false
    },
    role: {
        type: String,
        enum: ["admin", "viewers", "editor"],
        default: "viewers"
    }

})

module.exports = mongoose.model('User', RegistrationSchema)