let Todo = require('../model/TodoModel')
let alltodocontro = async (req,res)=> {

    let alltodo = await Todo.find({}).populate(['categoryy', 'owner'])

    res.status(200).json({
        success: true,
        alltodo: alltodo
    })

}

module.exports = alltodocontro