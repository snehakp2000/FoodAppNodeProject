import RestaurantModel from "../models/restaurantModel.js";




// create restaurant
const createRestaurantController =async(req,res) =>{
    try{
       const {title,imgURL,foods,time,pickup,delivery,isOpen,ratingcount,code,coords}=req.body;

       if(!title){
        return  res.status(400).json({
            success:false,
            message:"Restaurant name is required"
        })

       }


       const newRestaurant = new RestaurantModel({
       title,
       imgURL,
       foods,
       time,
       pickup,
       delivery,
       isOpen,
       ratingcount,
       code,
       coords

       })

       await newRestaurant.save();
       res.status(201).json({
        success:true,
        message:"Restaurant created successfully",
        restaurant:newRestaurant
       })

    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success:false,
            message:"Error in creating restaurant",
            error:err.message
        })
    }
}


// get all restaurant

const getAllRestaurantController = async(req,res) => {
    try{

        const restaurants =await  RestaurantModel.find({});
        res.status(200).json({
            success:true,
            restaurants
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success:false,
            message:"Error in fetching restaurant",
            error:err.message

        })
    }
}

export{createRestaurantController, getAllRestaurantController};