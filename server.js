import mongoose from "mongoose";
import app from "./app.js";

const port = process.env.PORT || 5000;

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
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Password Hash Backend API is running!",
    port: 5000
  });
});


startServer();

