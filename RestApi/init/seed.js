import users from "../init/data.js"
import User from "../model/User.js";
import connectDB from "../config/db.js";


const insertData = async() =>{
    try{
        connectDB();
    await User.deleteMany({});
      const data = await User.insertMany(users);
        console.log("Data Intialized");


    } catch(error){
        console.log(error.message);

    }
}

insertData();


