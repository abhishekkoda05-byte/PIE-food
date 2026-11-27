const express = require("express");
const uploadrouter = express.Router();

const multer1 = require("../clodinary/mutler");
const cloudinary = require("../clodinary/cloudinary");

const upload = require("../schema/upload");
const middleware = require("../middleware/middleware");
const providerMiddleware = require("../middleware/provider")
const multer = require("multer");

uploadrouter.post("/upload", middleware, providerMiddleware,  multer1.array("images", 3), async (req, res) =>{
    try{
         const { title, price, description, location } = req.body;

         if(!req.files || !title || !price || !description || !location || req.files.length === 0){
            return res.status(400).json({message : "fill all the details "});
            alert("fill all the details ");
         }

         const foodupload = await upload.create({
            title,
            location: location,
            price:Number(price),
            description : description || "",
            owner : req.userId,
            images : req.files.map((file) => ({
                   imageUrl: file.path,
                   publicId: file.filename
            }))
         });
         res.status(201).json({message : "uploaded successfully", food : foodupload});
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message:"server issues"})
    }
});
//find 
uploadrouter.get("/upload", async (req, res) => {
    try{
    const foods= await upload.find();
    if(!foods){
        return res.status(404).json({message : "no foods"});
    }
     res.status(200).json({message : "created successfully", foods});
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues "})
    }
});
 // upload deatails page-api
uploadrouter.get("/upload/:id", middleware, async (req, res) => {
    try{
      const foodId = req.params.id;
      const data = await upload.findById(foodId);
      if(!data){
        return res.status(404).json({message : "product not found"});
      }

      res.status(200).json({message :"created", data})
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"})
    }
});
//delete a product 
uploadrouter.delete("/upload/:id", middleware, providerMiddleware, async (req, res) => {
    try{ 
      const foodId = req.params.id;
      const data = await upload.findById(foodId);
      if(!data){
        return res.status(404).json({message : "product not found"});
      }
      if(!data.owner || data.owner.toString() !== req.userId){
       return res.status(403).json({message : "u cannot delete this product"});
      } 
      for (const image of data.images){
        await cloudinary.uploader.destroy(image.publicId);
      }
      await upload.findByIdAndDelete(foodId);

      res.status(200).json({message : "deleted successfully"})
    }catch(error){
        console.error("delete:", error);
        return res.status(500).json({message : "server issues "});
    }
});
//update the products 
uploadrouter.put("/upload/:id", middleware, providerMiddleware, multer1.array("images", 3), async (req, res) => {
    try{
     const foodId = req.params.id;
     const data = await upload.findById(foodId);
     if(!data){
       return res.status(404).json({message : "product not found"});
     } 
     if(!data.owner || data.owner.toString() !== req.userId){
        return res.status(403).json({message : "u cannot update a product"});
     };
     const  { title, price, description, location } = req.body;

     const updateData = {};

     if(title !== undefined){
        updateData.title = title;
     };
     if(price !== undefined){
        const newprice = Number(price);

        if(!Number.isFinite(newprice) || newprice < 0){
            return res.status(400).json({message : "invalid price"});
        };
        updateData.price = newprice;
     };

     if(description !== undefined ){
        updateData.description = description;
     };
     
     if(location !== undefined ){
        updateData.location = location;
     };
     if(req.files && req.files.length > 0){
        for (const image of data.images){
            await cloudinary.uploader.destroy(image.publicId);
        };

        updateData.images = req.files.map((file) => ({
            imageUrl : file.path,
            publicId : file.filename
        }));
     }
     const updatedFood = await upload.findByIdAndUpdate(
            foodId,
            { $set: updateData },
            {
                   returnDocument: "after",
                   runValidators: true
            } 
        );
        res.status(200).json({message:"updated", food:updatedFood})

    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"})
    }
})

module.exports = uploadrouter;
