import mongoose from "mongoose"
import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import userRoutes from "./routes/userRoute.js";
import authRoutes from "./routes/authRoute.js";

dotenv.config();// after calling only we can able to access

const port = process.env.PORT || 5000;

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173"
}));

app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
// app.use("/api/admin",adminRoutes); 

mongoose.set("sanitizeFilter",true);

const startServer = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected successfully");
        app.listen(port, () => {
            console.log(`server running on http://localhost:${port}`);
        });
    }
    catch(error){
        console.error("MongoDB conncetion failed: ",error);
        process.exit(1);
    }
};
//mongodb+srv://gowshalyap2025aiml_db_user:<db_password>@cluster0.qomedn1.mongodb.net/
startServer();

// console.log("JWT SECRET EXISTS: ", !!process.env.JWT_SECRET);
// console.log("MONGODB_URI EXISTS: ", !!process.env.MONGODB_URI);
// console.log("PORT EXISTS: ", !!process.env.PORT);

