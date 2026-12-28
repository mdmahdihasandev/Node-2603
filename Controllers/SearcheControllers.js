let Todo = require('../model/TodoModel') 
let Searchcontro = async (req,res)=> {

    let {search} = req.query;

    if(!search){
        return res.status(400).json({
            success: false,
            message: "not search"
        })
    }

    let data =  await Todo.find({
        owner: req.body.owner,
         $or: [
            {
                task: {
                    $regex: search,
                    $options: "i"
                }
            },
            {
                description: {
                    $regex: search,
                    $options: "i"
                }
            },
            {
                priority: {
                    $regex: search,
                    $options: "i"
                }
            },
            {
                "checklist.subtask": {
                    $regex: search,
                    $options: "i"
                }
            },
         ]
    })

    res.status(200).json({
       data
    })

}

module.exports = Searchcontro