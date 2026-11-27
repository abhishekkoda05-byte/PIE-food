const jwt = require("jsonwebtoken");


const auth = (req, res, next ) => {
    try{
       const authHeader = req.headers.authorization;

       if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({message:"access denied"})
       };

       const token = authHeader.split(" ")[1];

       const decoded = jwt.verify(token, process.env.JWT_SECRET);

       req.userId = decoded.id;
       next();
    }catch(error){
        console.error(error.message || "server isssues " );
        res.status(500).json({message : "server issues "});
    }
}

module.exports = auth;