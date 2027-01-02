let Todo = require('../model/TodoModel')

let SeacrhTodoController = async (req,res)=> {
    try {

        let { search } = req.query


        let data = await Todo.find({
            owner: req.body.owner,

            $or: [
                {
                task: {
                    $regex: search,
                    $options : "i"
                }
            },
                {
                priority: {
                    $regex: search,
                    $options : "i"
                }
            },
                {
                description: {
                    $regex: search,
                    $options : "i"
                }
            },
                {
                "checklist.subtask": {
                    $regex: search,
                    $options : "i"
                }
            },
        ]

        })

        return res.status(200).json({
            success: true,
            message: "successfully",
            data:data
        })

        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message:  error.message
        })
    }
    

}
module.exports = SeacrhTodoController