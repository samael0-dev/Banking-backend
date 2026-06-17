import dotenv from "dotenv"; 
import mongoose from "mongoose";

dotenv.config();

function connectToDB() {
    mongoose.connect(process.env.MONGO_URI)
    .then(()=> {
        console.log("Server has been made. Connected to DB")
    })
    .catch(err=>{
        console.log("Error connecting to DB")
        process.exit(1)
    })
}

export default connectToDB;