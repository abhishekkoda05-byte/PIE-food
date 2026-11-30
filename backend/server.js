require("dotenv").config();
const express = require("express");
const router = require("./routes/auth");
const profileRouter = require("./routes/profile");
const Uploadrouter = require("./routes/upload");
const providerRouter = require("./routes/provider");
const orderRouter = require("./routes/orders");
const locationRouter = require("./routes/locationroute");
const cors = require("cors");

const connectDB = require("./database/mongoose");
const { listenerCount } = require("./schema/users");
const app = express(); 
const PORT = 3000;
app.use(express.json());
app.use(cors({
       origin: 
       [
        "http://localhost:5173",
        "https://pie-food.vercel.app"

       ]

}))

//api connections 
app.use("/api", router);
app.use("/api", profileRouter);
app.use("/api", Uploadrouter); 
app.use("/api", providerRouter);
app.use("/api", orderRouter);
app.use("/api", locationRouter);

app.get("/health", (req, res) => {
    res.status(200).json({
        status : "ok",
        message : "Pie backend is running"
    })
})

async function connect(){
    await connectDB();

    app.listen(PORT, () => {
        console.log(`server running at port ${PORT}`);
    })
}
connect();




