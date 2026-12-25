let Todo = require('../model/TodoModel')
let alllowtodo = async (req,res)=> {

    let alllow = await Todo.find({priority: "low"})

    res.status(200).json({
        success: true,
        alllow
    })

}
module.exports = alllowtodo