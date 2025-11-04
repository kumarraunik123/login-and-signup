import mongoose from "mongoose"; 

const ConnectDB = async() => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log("connection is successful");
    } 
    catch(error){
        console.log("connection error", error);
    }
} 

export default ConnectDB;   