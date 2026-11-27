const express = require("express");
const orderRouter =  express.Router();

const order = require("../schema/orders");
const food = require("../schema/upload");
const User = require("../schema/users");
const middleware = require("../middleware/middleware");
const mongoose = require("mongoose");
const providersMiddleware = require("../middleware/provider");
const providerRouter = require("./provider");

orderRouter.post("/order", middleware, async (req, res) => {
    try{
     const { foodId, quantity, deliveryType, deliveryAddress } = req.body;
     if(!foodId || !quantity || !deliveryType){
        return res.status(400).json({message : "fill all the details"})
     } 
     if(!mongoose.Types.ObjectId.isValid(foodId)){
        return res.status(404).json({message : "invalid food id"});
     } 
     const quantity1 = Number(quantity);
     if(!Number.isInteger(quantity1) || quantity1 < 1){
        return res.status(400).json({message : "quantity must be possitive "});
     } ;

     if(!["delivery", "pickup"].includes(deliveryType)){
        return res.status(400).json({message : "invalid delivery type"});
     } ;
     if(deliveryType === "delivery" && (!deliveryAddress || !deliveryAddress.trim())){
        return res.status(400).json({message : "delivery adress is required"});
     }

     const Food = await food.findById(foodId);
     if(!Food){
        return res.status(404).json({message : "food not found"});
     };

     const provider = await User.findById(Food.owner);
     if(!provider || provider.role !== "provider" || provider.status !== "approved"){
        return res.status(400).json({message :" food provider is not avaliabnle"});
     };
     if(Food.owner.toString() === req.userId){
        return res.status(403).json({message : "you cannot order your product"});
     }
     const totalPrice = Food.price * quantity1;
     const newOrder = await order.create({
        customer : req.userId,
        provider : Food.owner,
        food : Food._id,
        quantity : quantity1,
        totalPrice,
        deliveryType,
        deliveryAddress : deliveryType === "delivery" ? deliveryAddress.trim() : "",
        status : "pending"
     });

     res.status(201).json({message : "order placed successfully", newOrder});
    }catch(error){
        console.error(error.message);
        res.status(500).json({message : "server issues"});
    }
});
//get orders
orderRouter.get("/myorders", middleware, async (req, res) => {
   try{
    const orders = await order.find({customer : req.userId}).populate("food").populate("provider", "name email").sort({createdAt : -1});
    res.status(200).json({message : "orders", orders})
   }catch(error){
      console.error(error.message);
      return res.status(500).json({message : "server issues"});
   }
});
//incoming-order details
orderRouter.get("/incomingorders", middleware, providersMiddleware, async (req, res) => {
   try{
    const incomingOrders = await order.find({
      provider : req.userId,
      status : "pending"
    }).populate("food").populate("customer", "name email").sort({ createdAt : -1});
    res.status(200).json({message : "incoming orders ", incomingOrders})
   }catch(error){
      console.error(error.message);
      return res.status(500).json({message : "server issues"});
   }
});
//accept order 
orderRouter.patch("/:id/accept", middleware, providersMiddleware, async (req, res) => {
   try{
    const orderId = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(orderId)){
      return res.status(404).json({message : "order not found "});
    } 
    const existingOrder = await order.findOne({
      _id  : orderId,
      provider : req.userId,
      status : "pending"
    });
    if(!existingOrder){
      return res.status(404).json({message : "order not found "});
    };
     existingOrder.status = "accepted" ;
     await existingOrder.save();
     res.status(200).json({message : "accepted", existingOrder});
   }catch(error){
      console.error(error.message);
      return res.status(500).json({message : "server issues"});
   }
});
//reject order 
orderRouter.patch("/:id/reject", middleware, providersMiddleware, async (req, res) => {
   try{
  const orderId = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(orderId)){
      return res.status(404).json({message : "order not found"});
    }
    const existingOrder = await order.findOne({
       _id : orderId,
       provider : req.userId,
       status : "pending"
    });
    if(!existingOrder){
      return res.status(404).json({message : "order not found "});
    };
    existingOrder.status = "rejected";
    await existingOrder.save();
    res.status(200).json({message : "order rejected", existingOrder});
   }catch(error){
      console.error(error.message);
      return res.status(500).json({message : "server issues "});
   }
});
//accept-prepare-ready-delivery
orderRouter.patch("/:id/status", middleware, providersMiddleware, async (req, res) => {
   try{
     const orderId = req.params.id;
     const { status } = req.body;
     if(!mongoose.Types.ObjectId.isValid(orderId)){
      return res.status(404).json({message : "order not found"});
     };
     const allowedStatus = {
      accepted : "preparing",
      preparing : "ready",
      ready : "delivered"
     };
     const existingOrder = await order.findOne({
      _id : orderId,
      provider:req.userId
     });
     if(!existingOrder){
      return res.status(404).json({messsage : 'order not found'});
     };
     if(allowedStatus[existingOrder.status] !== status){
      return res.status(400).json({message : "invalid order"});
     };
     existingOrder.status = status;
     await existingOrder.save();
     res.status(200).json({message : "order created successfully", existingOrder});
   }catch(error){
      console.error(error.message);
      return res.status(500).json({message : "server issues"});
   }
});

//history 
orderRouter.get("/history", middleware, providersMiddleware, async (req, res) => {
   try{
    const orders = await order.find({
      provider : req.userId
    }).sort({ createdAt : -1});
    res.status(200).json({message : "sucessfully fetched history", orders})
   }catch(error){
      console.error(error.message);
      return res.status(500).json({message : " server issues"});
   }
})

module.exports = orderRouter;