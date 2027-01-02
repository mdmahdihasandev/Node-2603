let Todo = require('../model/TodoModel')
let { readSheet } = require('read-excel-file/node')

let schema = {
    task: {
        column: 'task',
        type: String
    },

    priority: {
        column: 'priority',
        type: String
    },

    date: {
        column: 'date',
        type: Date
    },

    description: {
        column: 'description',
        type: String
    },

    checklist: {
        column: 'checklist',
        type: String
    },

    categoryy: {
        column: 'categoryy',
        type: String
    },

    owner: {
        column: 'owner',
        type: String
    }
}


let BulkUploadsContr = async (req,res)=> {
    

        const { objects, errors } = await readSheet(req.file.path, { schema })

        console.log("Todo Data:", objects)
        console.log("Excel Errors:", errors)

        let todos = objects.map(item=> ({
            task: item.task,
            priority: item.priority,
            date: item.date,
            description: item.description,
            checklist: JSON.parse(item.checklist),
            categoryy: item.categoryy,
            owner: item.owner
        }))
        await Todo.insertMany(todos)

   
}

module.exports = BulkUploadsContr