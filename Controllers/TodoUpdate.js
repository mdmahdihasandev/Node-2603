let Todo = require('../model/TodoModel')
let todoupdated = async (req,res)=> {
    let {id} =  req.params

    let updatetodo = await Todo.findByIdAndUpdate({_id:id}, req.body, {new:true})

    res.status(200).json({
        success: true,
        message: "Update Done"
    })

}
module.exports = todoupdated