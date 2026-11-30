const express = require("express");
const locationRouter = express.Router();
const location = require("../schema/location");
const User = require("../schema/users");
const middleware = require("../middleware/middleware");

 locationRouter.post("/location", middleware, async (req, res) => {
    try{
     const { latitude, longitude, deliveryRadius } = req.body;
     if(
        latitude === undefined || 
        longitude === undefined || 
        !Number.isFinite(Number(latitude)) || 
        !Number.isFinite(Number(longitude)) || 
        Number(latitude) < -90 ||
        Number(latitude) > 90 ||
        Number(longitude) < -180 || 
        Number(longitude)  > 180 
     ){
        return res.status(400).json({message :"invalid location co-ordinates"});
     } 

     const user = await User.findById(req.userId);

     if(!user){
        return res.status(404).json({message : "user not found"});
     }  ;
     if(user.role === "provider" && user.status !== "approved"){
        return res.status(403).json({message : "provider should be approved"});
     } ;

     let radius = 0; 

    if (user.role === "provider") {
      radius = deliveryRadius === undefined ? 5 : Number(deliveryRadius);

      if (!Number.isFinite(radius) || radius <= 0) {
        return res.status(400).json({
          message: "invalid delivery radius"
        });
      }
    }
   const savedLocation = await location.findOneAndUpdate({ user : req.userId }, {
    latitude : Number(latitude),
    longitude : Number(longitude),
    deliveryRadius: radius
   }, {
    new :true,
    upsert:true,
    runValidators : true
   });
   res.status(200).json({message : "location saved sucessfully", savedLocation})
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"});
    }
 });
 //get location 
 locationRouter.get("/location", middleware, async (req, res) => {
    try{
   const savedLocation = await location.findOne({user : req.userId});
   if(!savedLocation){
    return res.status(404).json({message : "location not found"});
   };
   res.status(200).json({message : "location fetched", savedLocation});
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"});
    }

 });
 //update locattion 
 locationRouter.put("/location", middleware, async (req, res) => {
    try{
       const { latitude, longitude, deliveryRadius } = req.body;
        
       if(
        latitude === undefined || 
        longitude === undefined ||
        !Number.isFinite(Number(latitude)) ||
        !Number.isFinite(Number(longitude)) || 
        Number(latitude) < -90 || 
        Number(latitude) > 90 ||
        Number(longitude) < -180 ||
        Number(longitude) > 180 
       ){
        return res.status(400).json({message : "invalid location params"});
       };
       const user = await User.findById(req.userId);
       if(!user){
        return res.status(404).json({message : "user not found "}) ;
       };
       if(user.role === "provider" && user.status !== "approved"){
         return res.status(400).json({message : "provider should be approved"});
       } ;
       let radius = 0;
       if(user.role === "provider"){
        radius = deliveryRadius === undefined ? 5 : Number(deliveryRadius) ;

        if(!Number.isFinite(radius) || radius <= 0 ){
            return res.status(400).json({message: "invalid radius"});
        }
       };

       const updatedLocation = await location.findOneAndUpdate({
         user : req.userId
       }, {
        latitude : Number(latitude),
        longitude : Number(longitude),
        deliveryRadius : radius
       }, {
        new :true,
        runValidators : true
       });
       if(!updatedLocation){
        return res.status(404).json({message : "location not found"});
       };
       res.status(200).json({messsage : "location updated ", updatedLocation});
    }catch(error){
        console.error(error.message);
        return res.status(500).json({message : "server issues"});
    }
 });
//post location 
locationRouter.post("/delivery", middleware, async (req, res) => {
    try{
       const { providerId } = req.body;

    // Check logged-in customer
    const customer = await User.findById(req.userId);

    if (!customer) {
      return res.status(404).json({
        message: "customer not found"
      });
    }

    if (customer.role !== "requester") {
      return res.status(403).json({
        message: "only customers can check delivery"
      });
    }

    // Find provider
    const provider = await User.findById(providerId);

    if (!provider || provider.role !== "provider" || provider.status !== "approved") {
      return res.status(404).json({
        message: "approved provider not found"
      });
    }

    // Get both locations
    const customerLocation = await location.findOne({
      user: req.userId
    });

    const providerLocation = await location.findOne({
      user: providerId
    });

    if (!customerLocation || !providerLocation) {
      return res.status(404).json({
        message: "customer or provider location not found"
      });
    }

    // Calculate distance using Haversine formula
    const toRad = (value) => value * Math.PI / 180;

    const lat1 = toRad(customerLocation.latitude);
    const lat2 = toRad(providerLocation.latitude);

    const latDiff = toRad(
      providerLocation.latitude - customerLocation.latitude
    );

    const lonDiff = toRad(
      providerLocation.longitude - customerLocation.longitude
    );

    const a =
      Math.sin(latDiff / 2) ** 2 +
      Math.cos(lat1) *
      Math.cos(lat2) *
      Math.sin(lonDiff / 2) ** 2;

    const distance =
      6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    const roundedDistance = Number(distance.toFixed(2));

    const available =
      distance <= providerLocation.deliveryRadius;

    res.status(200).json({
      message: available
        ? "delivery available"
        : "delivery not available",
      distance: roundedDistance,
      deliveryRadius: providerLocation.deliveryRadius,
      available,
      customerLocation: {
    latitude: customerLocation.latitude,
    longitude: customerLocation.longitude
    },

    providerLocation: {
        latitude: providerLocation.latitude,
        longitude: providerLocation.longitude
    }
        });
      
        console.log("Customer ID:", req.userId);
        console.log("Provider ID:", providerId);

        console.log("Customer location:", customerLocation);
        console.log("Provider location:", providerLocation);
    }catch(error){
        consol.error(error.message);
        return res.status(500).json({message : "server issues"});
    }
});

//delete location 
locationRouter.delete("/delete-location", middleware, async (req, res) => {
  try{
    const deleteLocation = await location.findOneAndDelete(
      { user : req.userId }
    );

    if(!deleteLocation){
      return res.status(404).json({message : "location not found "});
    };

    res.status(200).json({message :"deleted sucessfully", locationDelete : deleteLocation});
  }catch(error){
    console.error(error.message);
    return res.status(500).json({message : "server issues"});
  }
})
module.exports = locationRouter;
