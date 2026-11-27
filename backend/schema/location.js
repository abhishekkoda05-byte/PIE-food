const mongoose = require("mongoose");

const locationStatus = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
        unique : true
    },
    latitude : {
        type : Number,
        required : true
    },
    longitude : {
        type : Number,
        required : true
    },
    deliveryRadius : {
        type : Number,
        default : 5
    }
}, { timestamps : true });

const location = mongoose.model("location", locationStatus);

module.exports = location ;