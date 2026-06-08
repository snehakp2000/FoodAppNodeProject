import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { createRestaurantController ,getAllRestaurantController} from "../controllers/restaurantController.js";

const router =  express.Router();

//create restaurant 
router.post('/create',authMiddleware,createRestaurantController);

// get all restaurant
router.get('/getall',authMiddleware,getAllRestaurantController);

export default router;