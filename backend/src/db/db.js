const mongoose = require('mongoose')

function connectdb(){
    mongoose.connect(process.env.MONGODB_URL).then(()=>{
        console.log("server connected to database")
    }).catch((err)=>{
        console.log("server not connected to database")
    })
}

module.exports = connectdb;