
require("dotenv").config({ path: "../.env" });

const mongoose = require("mongoose");
const admin = require("../schema/admin");
const bcrypt = require("bcrypt");
const connectDB = require("../database/mongoose");

const connectAdmin = async () => {
    try {
        await connectDB();

        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Admin details missing in .env");
        }

        const existingUser = await admin.findOne({
            email: ADMIN_EMAIL.trim().toLowerCase()
        });

        if (existingUser) {
            console.log("Admin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

        const Admin = await admin.create({
            name: ADMIN_NAME,
            email: ADMIN_EMAIL.trim().toLowerCase(),
            password: hashedPassword
        });

        console.log("Admin created successfully:", Admin.email);

    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

connectAdmin();
