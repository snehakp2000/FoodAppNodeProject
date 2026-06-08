import UserModel from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// register controller

const registerController =async (req, res) => {
    try{
        const { userName, email, password, address,phone } = req.body;
        if(!userName || !email || !password || !phone){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        const existingUser = await UserModel.findOne({email});
        if(existingUser){
            return res.status(400).json({
                success: false,
                message: "User already exists"
            })
        }

        var salt=bcrypt.genSaltSync(10);
        var hash=bcrypt.hashSync(password,salt);
        const newUser = new UserModel({
            userName,
            email,
            password:hash,
            address,
            phone
        });
        await newUser.save();
        res.status(201).json({
            success: true,
            message: "User registered successfully"
        });
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Error in registration",
            error: err.message
        })

}
}

// login controller

const loginController = async (req, res) => {
    try{
        const { email, password } = req.body;
        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            })
        }
        const user= await UserModel.findOne({email});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User not found"
            })
        }
        const isMatch = bcrypt.compareSync(password, user.password);
        if(!isMatch){
            return res.status(400).json({
                success:false,
                message:"invalid credentials"
            })
        }
        console.log("JWT_SECRET:", process.env.JWT_SECRET);
        const token=jwt.sign({userId: user._id},process.env.JWT_SECRET,{expiresIn:'6d'});
        res.status(200).json({
            success:true,
            message:"Login successful",
            token
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Error in login",
            error: err.message
        })
    }
}



export { registerController, loginController };