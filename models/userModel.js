import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:[true,"user name is required"]
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:true
    },
    password:{
        type:String,
        required:[true,"password is required"]
    },
    address:{
        type:String,
        
    },
    phone:{
        type:String,
        required:[true,"phone number is required"]
    },
    userType:{
        type:String,
        default:"client",
        enum:["client","admin","vendor","driver"]
    }

},{timestamps:true});

const UserModel = mongoose.model("users",UserSchema);
export default UserModel;
    

