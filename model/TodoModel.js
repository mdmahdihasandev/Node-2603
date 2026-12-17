let mongoose = require('mongoose')
let {Schema} = mongoose

let TodoSchema = new Schema({
    task: {
        type: String,
        required: true,

    },

    priority: {
        type: String,
        enum: ["admin", "vieowere", "editor","public"],
        default: "vieowere"
    },

    date: {
        type: Date
    },

    description: {
        type: String,
    }
})


module.exports = mongoose.model('Todo', TodoSchema)