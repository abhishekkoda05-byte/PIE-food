 const express = require("express");
 const router = express.Router();
 const jwt = require("jsonwebtoken");
 const bcrypt = require("bcrypt");
 const middleWare = require("../middleware/middleware")
 const User = require("../schema/users");
 const admin  = require("../schema/admin")
  
 // Register 
 router.post("/register", async (req, res) => {
    try{
       const { name, email, password } = req.body;

       if(!name || !email || !password){
        return res.status(400).json({message:"fill all the details"});
       };

       const existingUser = await User.findOne({
        email : email.toLowerCase()
       });
       if(existingUser){
        return res.status(401).json({message : "email already exists "});
       } ;
      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = await User.create({
        name:name,
        email:email.trim().toLowerCase(),
        password:hashedPassword
      });
      const token = jwt.sign(
        {id:newUser._id},
        process.env.JWT_SECRET,
        {expiresIn : "7d"}
      )
      res.status(200).json({message: "created successfully", token:token, userid : newUser._id })
    }catch(error){
        console.error(error.message || "server does not exist");
       return  res.status(500).json({message: "server issues"})
    }
 });


 ///login  
 router.post("/login",   async (req, res) => {
    try{
      const { email, password } = req.body;

      if(!email || !password){
        return res.status(400).json({message:"fill all the details"});
      };

      const existingUser = await User.findOne({
        email : email.trim().toLowerCase(),
      
      });

      if(!existingUser){
        return res.status(401).json({message:"email does not exist"});
      };
      const compare = await bcrypt.compare(password, existingUser.password);

      if(!compare){
        return res.status(401).json({message:"incorrect password"});
      };

      const token = jwt.sign(
        {id:existingUser._id},
        process.env.JWT_SECRET,
        {expiresIn : "7d"}
      );
      res.status(200).json({message : "created sucessfully",
         token:token,
          _id: existingUser._id,
          name:existingUser.name,
          role : existingUser.role,
          status : existingUser.status
        })

    }catch(error){
        console.error(error.message || "server does not respond");
        return  res.status(500).json({message:'server issues'})
    }
 });

 
 ///admin login 

router.post("/login1",  async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "fill all the details"
            });
        }

        const userEmail = email.trim().toLowerCase();

        // Check both collections
        const existingAdmin = await admin.findOne({ email: userEmail });
        const existingUser = await User.findOne({ email: userEmail });

        if (!existingAdmin && !existingUser) {
            return res.status(401).json({
                message: "email does not exist"
            });
        }

        let account;
        let type;

        // Check admin password first
        if (existingAdmin &&
            await bcrypt.compare(password, existingAdmin.password)) {
            account = existingAdmin;
            type = "admin";
        }
        // Otherwise check normal user password
        else if (existingUser &&
            await bcrypt.compare(password, existingUser.password)) {
            account = existingUser;
            type = "user";
        }
        else {
            return res.status(401).json({
                message: "incorrect password"
            });
        }

        const token = jwt.sign(
            {
                id: account._id,
                type: type
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(200).json({
            message: "login successful",
            token,
            name: account.name,
            type,
            ...(type === "user" && {
                role: account.role,
                status: account.status
            })
        });

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({
            message: "server issues"
        });
    }
});



 module.exports = router ; 