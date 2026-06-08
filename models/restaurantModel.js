import mongoose from "mongoose";

const restaurantSchema= new mongoose.Schema({
    title:{
        type:String,
        required:[true,"restaurant name is required"]
    },
    imgURL:{
        type:String,
    },
    foods:{
        type:Array,
    },
    time:{
        type:String
    },
    pickup:{
        type:Boolean,
        default:true
    },
    delivery:{
        type:Boolean,
        default:true
    },
    isOpen:{
        type:Boolean,
        default:true
    },
     ratingcount:{
        type:String
    },
    code:{
        type:String
    },
    coords:{
        id:{tye:String},
        latitude:{type:Number},
         longitude:{type:Number},
          latitudeDelta:{type:Number},
           longitudeDelta:{type:Number},
           adress:{type:String},
           title:{type:String}
    },
   

},{timeStamps:true});

const restaurantModel= mongoose.model("restaurants",restaurantSchema);
export default restaurantModel;