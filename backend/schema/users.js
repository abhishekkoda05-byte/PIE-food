const mongoose = require("mongoose");

const users = new mongoose.Schema({
  name : {
    type : String,
    required : true
  }, 
  email : {
    type : String,
    required : true,
    unique : true
  } ,
  password : {
    type : String,
    required : true
  },
  phoneNumber : {
    type : Number
  },
  location : {
    type : String
  } ,
  bio : {
    type : String 
  }, 
  profileImage : {
    type : String
  },
  role : {
    type : String,
    enum : ["requester", "provider"],
    default : "requester"
  },
  status : {
    type : String,
    enum : [ "none", "pending", "approved", "rejected"],
    default : "none"
  }

}, { timestamps : true }) ;

const User = mongoose.model("User", users);

module.exports = User ; 