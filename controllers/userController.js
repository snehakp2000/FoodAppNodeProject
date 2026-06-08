import userModel from "../models/userModel.js";
import bcrypt from 'bcryptjs';

const getUserController = async (req, res) => {
   try{
     const user= await userModel.findById({_id:req.userId});
     if(!user){
      return res.status(400).json({
         success:false,
         message:"user not found",  
      })
     }
     user.password=undefined;
     res.status(200).json({
        success:true,
        user:user
     });
   }
   catch(err){
      console.log(err);
      res.status(500).json({
         success:false,
         message:"Error in fetching user data",
         error:err.message
      })
   }
};


const updateUserController = async (req,res) =>{
try{
    //find the user
    const user = await userModel.findById({_id:req.userId});
    if(!user){
        return res.status(400).json({
            success:false,
            message:"User not found"
        })
    }

    //update the user
    cost [Username,email,address]=reg.body;
    if(Username) user.username=username;
    if(email) user.email=email;
    if(address) user.address=address;
    await user.save();
    res.status(200).json({
      success:true,
      message:"User data updated successfully",
      user
    })
}
catch(err){
   console.log(err);
   res.status(500).json({
      success:false,
      message:"Error in updating user data",
      error:err.message
   })
}
  


}


//reset password
const resetPasswordController = async(req,res) => {
try{
  const {email,newpassword}=req.body;
  if(!email || !newpassword){
   return res.status(400).json({
      success:false,
      message:"Email and new Password are required"
   })
  }
  const user =await userModel.findOne({email});
  if(!user){
   return res.status(400).json({
      success:false,
      message:"User not found"
   })
  }
  var salt = bcrypt.genSaltSync(10);
  var hash = bcrypt.hashSync(newpassword,salt);
  user.password=hash;
  await user.save();
  res.status(200).json({
   success:true,
   message:"Password reset successfully"
  })

}
catch(err){
   console.log(err);
   res.status(500).json({
      success:false,
      message:"Error in resetting password"
   })
}
}


const deleteUserController = async (req,res) =>{
   try{
      await userModel.findByIdAndDelete({_id:req.params.id});
      res.status(200).json({
         success:true,
         message:"User deleted successfully"
      })
   }
   catch(err){
      console.log(err);
      res.status(500).json({
         success:false,
         message:"Error in deleting user",
         error:err.message
      })
   }
}

export { getUserController, updateUserController ,resetPasswordController, deleteUserController};