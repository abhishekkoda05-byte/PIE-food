const mongoose = require("mongoose");

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGOOSE, {
            dbName : "PIE"
        });
        console.log("mongoose connected successfully");
    }catch(error){
        console.error(error.message || "server did not respond");
        process.exit(1);
    }
};

module.exports = connectDB ;