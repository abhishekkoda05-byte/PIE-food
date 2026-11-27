const jwt = require('jsonwebtoken');
const admin = require("../schema/admin");

const adminAuth = async (req, res, next) => {
    try{
     const authHeader = req.headers.authorization;

     if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({message : "access denied"});
     } 
     const token = authHeader.split(" ")[1];
     const decoded = jwt.verify(token, process.env.JWT_SECRET);

     if(decoded.type !== "admin"){
        return res.status(403).json({message : "admin acess only"});
     } 
     const existingAdmin = await admin.findById(decoded.id);
     if(!existingAdmin){
        return res.status(401).json({message : "admin not found "});
     } 
     req.adminId = existingAdmin._id;
     next();
    }catch(error){
        console.error(error.message)
        return res.status(401).json({message : "server issues" })
    }
} 

module.exports = adminAuth;