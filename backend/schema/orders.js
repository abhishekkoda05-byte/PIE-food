
const mongoose = require("mongoose");

const orders = new mongoose.Schema({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    provider: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    food: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Food",
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },

    deliveryType: {
        type: String,
        enum: ["delivery", "pickup"],
        required: true
    },

    deliveryAddress: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: ["pending", "accepted", "rejected", "preparing", "ready", "delivered"],
        default: "pending"
    }

}, { timestamps: true });

const Order = mongoose.model("Order", orders);

module.exports = Order;
