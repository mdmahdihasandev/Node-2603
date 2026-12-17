let mongoose = require('mongoose')
let ConfigMongodb =  async (req,res)=> {

    mongoose.connect(process.env.MONGODB_URL).then(()=> {
    console.log("Connected!");
    
})

}

module.exports = ConfigMongodb