import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../model/user.js";

const Router = express.Router();
//REGISTER USER
Router.post("/register", async (req, res) => {
    try {
        const {name, email, password,role}= req.body;

        //validation
        if(!name || !email || !password){
            return res.status(400).json({msg:"Please enter all fields"});
        }

        //validate password
        if(password.length <= 8){
            return res.status(400).json({
                msg:"Password must be atleast 8 characters long"
            });
        }

        //validate role
        const selectedRole = role || "User";

        if(!["User","Admin"].includes(selectedRole)){
            return res.status(400).json({
                msg:"Invalid role selected"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        //check existing user
        const existingUser = await User.findOne({email:normalizedEmail});

        if(existingUser){
            return res.status(400).json({
                msg:"User already exists"
            });
        }

        //hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        //create user
        const user = await User.create({
            name,
            email:normalizedEmail,
            password:hashedPassword,
            role:selectedRole
        });

        res.status(201).json({
            msg:"User registered successfully",
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        });

    } catch (error) {
        if(error.code === 11000 ){ // same email already exists na 11000 not only for email for all fields
            return res.status(409).json({
                msg:"Email already exists"
            });
        }
        console.error("Error in user registration: ", error);
        res.status(500).json({
            msg:"Registration failed Server error"
        });
    }

});

//login user
Router.post("/login", async (req, res) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                msg:"Please enter all fields"});
        }

        //find user
        const user = await User.findOne({
            email:email.trim().toLowerCase()
        });

        if(!user){
            return res.status(400).json({
                msg:"Invalid email or password"
            });
        }

        //compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(401).json({
                msg:"Invalid credentials"
            });
        }

        //generate JWT token 
        const token = jwt.sign(
            {id:user._id, role:user.role},
            process.env.JWT_SECRET,
            {expiresIn:process.env.JWT_EXPIRES_IN||"1d"}
        );
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            msg:"Login successful",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
            
        });


    } catch (error) {
        console.error("Error in user login: ", error);
        res.status(500).json({
            msg:"Login failed Server error"
        });
    }
});

export default Router;
