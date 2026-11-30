const express = require("express");
const profileRouter  = express.Router();
const bcrypt = require("bcrypt");

const User = require("../schema/users");
const middleware = require("../middleware/middleware");
const upload = require("../clodinary/mutler");
  
// geting the details 
 profileRouter.get("/profile", middleware, async (req, res) => {
    try{
      const user = await User.findById(req.userId).select("-password");
      if(!user){
        return res.status(404).json({message : "user not found "});
      } 
      res.status(200).json({message : "profile fetched successfully", user })
    }catch(error){
        console.error(error.message || "server issues");
        return res.status(500).json({message :" server issues "});
    }
 });
 //update 
  profileRouter.put("/profile", middleware, async (req, res) => {
    try{
     const { name, phoneNumber, bio, location, profileImage } = req.body;
     const safeProfileImage = typeof profileImage === "string" && /^https?:\/\//.test(profileImage) ? profileImage : "";
     
     const updated = await User.findByIdAndUpdate( 
        req.userId,{
            $set : {
                name,
                bio,
                profileImage: safeProfileImage,
                location,
                phoneNumber
            }
        } , {
            new :true ,
            runValidators : true 
        }

     ).select("-password");
     if(!updated){
        return res.status(404).json({message :"user not found"});
     }
     res.status(200).json({message:"updated profile", user:updated})
    }catch(error){
        console.error(error.message || "server issues ");
        return res.status(500).json({message:"server issues "})
    }
  });

profileRouter.put("/profile-image", middleware, upload.profileUpload.single("profileImage"), async (req, res) => {
    try{
     if(!req.file){
       return res.status(400).json({message : "profile image is required"});
     }
     const updated = await User.findByIdAndUpdate(
        req.userId,
        {$set : {profileImage : req.file.path}},
        {new : true, runValidators : true}
     ).select("-password");
     if(!updated){
       return res.status(404).json({message :"user not found"});
     }
     res.status(200).json({message:"profile image updated", profileImage:req.file.path, user:updated})
    }catch(error){
       console.error(error.message || "server issues ");
       return res.status(500).json({message:"server issues "})
    }
});

  // passchange
profileRouter.put("/changepass", middleware, async (req, res) => {
    try{
     const { currentPassword, newPassword } = req.body;
     if(!currentPassword || !newPassword){
        return res.status(400).json({message : "entre all details"});
     };

     const user = await User.findById(req.userId);

     if(!user){
        return res.status(404).json({message : "password not found"})
     };

     const match = await bcrypt.compare(currentPassword, user.password);
     if(!match){
        return res.status(401).json({message :"current password is incorrect"});
     };

     const hashed = await bcrypt.hash(newPassword, 10);

     user.password = hashed ; 
     await user.save();

     res.status(200).json({message :"password changed "});
    }catch(error){
        console.error(error.message || "server issues");
        return res.status(500).json({message:"server issues"})
    }
});

module.exports = profileRouter;