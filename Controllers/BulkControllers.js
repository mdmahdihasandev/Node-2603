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

module.exports = schema


let bulkuloadcontro = async (req,res)=> {
    const { objects } = await readSheet(req.file.path, { schema })
    console.log(objects);
    await Todo.insertMany(objects)
    
}
module.exports = bulkuloadcontro 