let mongoose = require('mongoose')
let {Schema} = mongoose

let TodoSchema = new Schema({
    task: {
        type: String,
        required: true,

    },

    priority: {
        type: String,
        enum: ["hight", "low", "mediam","slow"],
        default: "low"
    },

    date: {
        type: Date
    },

    description: {
        type: String,
    }
})


module.exports = mongoose.model('Todo', TodoSchema)