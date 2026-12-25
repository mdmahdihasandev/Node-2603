let Todo = require('../model/TodoModel')
let Todocontrollers = async (req,res)=> {

    let {task, priority, date ,description,checklist, categoryy, owner , images} = req.body

    let error = {}

    if(!task ){
        error.task = "pleas task"
    }
    if(!priority ){
        error.priority = "pleas priority"
    }
    if(!date ){
        error.date = "pleas date"
    }
    if(!description ){
        error.description = "pleas descripton"
    }
    if(!checklist ){
        error.checklist = "pleas checklist"
    }

    if(Object.keys(error).length > 0){
      return  res.status(400).json({
            success: false,
            error
           
        })
    }

    await Todo.create({
        task,
        priority,
        description,
        date,
        checklist,
        categoryy,
        owner,
        images: req.file.path
    })

    res.status(200).json({
        success: true,
        message: "Todo Done"
    })



    

}

module.exports = Todocontrollers