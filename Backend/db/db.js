const mongoose = require("mongoose")

async function connectDB(){
    try {
        await mongoose.connect(process.env.DB)
        console.log("Database connection Successfull")
    }
    catch(err){
        console.log(err)
    }
}

module.exports = connectDB;