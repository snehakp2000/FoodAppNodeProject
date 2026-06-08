import JWT from "jsonwebtoken";
const authMiddleware=(req,res,next)=>{
    try{
        //get token from header
        const token=req.headers.authorization.split(" ")[1];
        JWT.verify(token,process.env.JWT_SECRET,(err,decoded)=>{
            if(err){
                return res.status(401).json({
                    success:false,
                    message:"Please provide a valid token"
                    
                })
            }
            else{
                req.userId=decoded.userId;
                next();
            }
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            success:false,
            message:"Unauthorized",
            error: err.message
        })
    }
}
export default authMiddleware;