const mongoose = require("mongoose");

const uploadSchema = new mongoose.Schema({
    title:{
        type:String,
        required : true
    },
    price : {
        type : Number ,
        required:true 
    },
    description : {
        type : String,
        required:true
    },
    location : {
        type : String,
        required : true
    },
    images : [{
        imageUrl : {
            type : String,
            required:true 
        },
        publicId : {
            type :String,
            required:true
        }
    }] ,
    owner : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    }

}, { timestamps : true});

const upload = mongoose.model("Food", uploadSchema);

module.exports = upload ; 