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
    },

    checklist: {
        type: [{
            subtask: String,
            checkitem: {
                type: Boolean,
                default: false
            }
        }]
    },

    categoryy: {
        type: Schema.Types.ObjectId,
        ref: "Cate",
        required: true
    },

    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

})


module.exports = mongoose.model('Todo', TodoSchema)