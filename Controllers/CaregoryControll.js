let Cate = require('../model/CategoryModel')
let CategoryContr = async (req,res)=> {

    let {catename,color,description, owner, categoryy} = req.body

    let error = {}

    if(!catename){
        error.catename = "pleas name"
    }
    if(!color){
        error.color = "pleas  color"
    }
    if(!description){
        error.description = "pleas description"
    }

    if(Object.keys(error).length > 0){
        return res.status(400).json({
            success: false,
            error
        })
    }

    await Cate.create({
        catename,
        color,
        description,
        owner,
        categoryy
    })

    res.status(200).json({
        success: true,
        message: "All Done"
    })


}

module.exports  = CategoryContr