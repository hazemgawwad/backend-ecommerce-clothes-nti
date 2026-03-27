import mongoose from "mongoose";
import dotenv from "dotenv";
import users from "./data/users.js";
import User from "./models/user.model.js";
import products from "./data/products.js";
import Product from "./models/product.model.js";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

const importData = async () => {
    try{
        await User.deleteMany();
        await Product.deleteMany();

        const createdUsers = await User.insertMany(users);
        const adminUser = createdUsers[0]._id;

        const sampleProducts = products.map((product) => {
            return { ...product, user: adminUser };
        });
        await Product.insertMany(sampleProducts);
        console.log('data importeddd');
        process.exit();
    }catch(error){
        console.error(`${error}`);
        process.exit(1);
    }
        
};
importData();