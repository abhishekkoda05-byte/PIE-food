const User = require("../schema/users");

const providersMiddleware = async (req, res, next) => {
    try{
       
     const userID = await User.findById(req.userId);
    
     if(!userID){
        return res.status(404).json({message : "user not found"})
     };
     if(userID.role !== "provider" || userID.status !== "approved"){
      return res.status(403).json({message : "only approved can upload images"});
     };
     next();
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"});
    }
}

module.exports = providersMiddleware;