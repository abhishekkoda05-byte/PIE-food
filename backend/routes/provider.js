const express = require("express");
const providerRouter = express.Router();
const upload = require("../schema/users");
const middleware = require("../middleware/middleware");
const adminMiddleware = require("../middleware/adminmiddleware")

providerRouter.post("/request", middleware, async (req, res) => {
    try{
       const userId = req.userId;
       const user = await  upload.findById(userId);

       if(!user){
        return res.status(404).json({message : "user not found"});
       };
       if(user.role !== "requester"){
        return res.status(400).json({message : "u are already a existing user "});
       };
       if(user.status === "pending"){
        return res.status(400).json({message :"request is pending"});
       } 
       if(user.status === "approved"){
        return res.status(400).json({message:"already a provider"})
       }
       user.status = "pending";
       await user.save();
       res.status(200).json({message : "request sent", status : user.status})
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues "});
    }
});
//outgoing request 
providerRouter.post("/outgoing", middleware, async (req, res) => {
    try{
      const user = await upload.findById(req.userId).select("name email role status");
      if(!user){
        return res.status(404).json({message : "user does not exist"});
      }
      res.status(200).json({message : "outgoing requests ", application: user})
      
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"}); 
    }
});

//incoming admin only
providerRouter.get("/incoming", adminMiddleware, async (req, res) => {
    try{
       const applications = await upload.find({
        role : "requester", 
        status : "pending"
       }).select(" name email phoneNumber location bio createdAt");
      if(!applications){
        return res.status(404).json({message : "no incoming requests"})
      }
      console.log(applications)
       res.status(200).json({message : "incoming request", application : applications})
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"});
    }
});
//acepted
providerRouter.patch("/:id/approve", adminMiddleware, async (req, res) => {
    try{
       const userId = req.params.id;
       const user = await upload.findOne({
        _id:userId,
        role : "requester",
        status : "pending"
       }) ;
       if(!user){
        return res.status(404).json({message : "user not found "});
       };

        user.role = "provider";
       user.status = "approved";
       await user.save();
       res.status(200).json({message : "request acceptted ", user})
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"})
    }
});
//rejected 
providerRouter.patch("/:id/rejected", adminMiddleware, async (req, res) => {
    try{
      const userId = req.params.id;
      const user = await upload.findOne({
        _id:userId,
        role:"requester",
        status : "pending"
      });
      if(!user){
        return res.status(404).json({message : "user not found "});
      } 
      user.role = "requester";
      user.status = "rejected";
      await user.save();
      res.status(200).json({message : "rejected", user})
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"});
    }
});
//incoming request for customer
providerRouter.get("/incoming-request", middleware, async (req, res) => {
    try{
      const user = await upload.findById(req.userId).select("-password");

      if(!user){
        return res.status(404).json({message : "user not found"});
      };
      res.status(200).json({message : "incoming request",
        name : user.name,
        role : user.role,
        status : user.status
      })
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"});
    }
});
module.exports = providerRouter;