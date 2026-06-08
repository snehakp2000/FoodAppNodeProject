import express from 'express';
import { getUserController, updateUserController , resetPasswordController , deleteUserController} from '../controllers/userController.js';
import authMiddleware from "../middlewares/authMiddleware.js";


const router = express.Router();

router.get('/', authMiddleware, getUserController);

router.put('/updateuser',authMiddleware,updateUserController);

router.post('/resetpassword',authMiddleware,resetPasswordController);

router.post('/deleteuser/:id',authMiddleware,deleteUserController);


export default router;