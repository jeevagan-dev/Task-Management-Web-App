import mongoose from "mongoose";


const connectDb = async () => {
    try{
     const connect = await mongoose.connect(process.env.MONGO_URL);
     console.log("Connected Sucsess");
     console.log(connect.connection.host);
    }
    catch(e){
        console.error(e);
    }
}

export default connectDb;