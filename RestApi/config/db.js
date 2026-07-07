import mongoose from "mongoose";

const connectDB = async () =>{
    try{

        const connection = await mongoose.connect("mongodb://127.0.0.1:27017/restapi")
        console.log("Mongodb connected successfully");

    } catch(error){
        console.log(error.message);
    }
}

export default connectDB;