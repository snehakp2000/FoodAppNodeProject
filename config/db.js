import mongoose from "mongoose";

const dbconnect =async ()=>{
    try{
         await mongoose.connect(process.env.MONGO_URL);
         console.log(`Connected to DB ${mongoose.connection.host}`);
    }
    catch(err){
        console.log("DB error",err);
    }
}
export default dbconnect;