let mongoose = require('mongoose')
let {Schema} = mongoose

let categorySchema = new Schema({
    catename: {
        type: String,
        required: true,
       
    },
    color: {
        type: String,
        default: "red"
    },
    description: {
        type: String,
    },

     owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
    
})

module.exports = mongoose.model('Cate', categorySchema)