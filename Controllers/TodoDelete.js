let Todo = require('../model/TodoModel')
let tododeleted = async (req,res)=> {
    let {id} = req.params
    let {imagesdelete} = req.body

    if(imagesdelete){
        let deleted = await Todo.findByIdAndUpdate({_id:id}, req.body,{new:true},{images: ""})
    }

    let deleted = await Todo.findByIdAndDelete(id)

    res.status(200).json({
        success: true,
        message: "Deleted"
    })

}
module.exports = tododeleted