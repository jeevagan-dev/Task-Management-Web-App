import mongoose from "mongoose";
 
const  dailyCheckSchema = new mongoose.Schema({
    goalId : { type : mongoose.Schema.Types.ObjectId , ref: "Goal" , required : true},
    date : {
        type: String , required: true
    },
    questions : [
        {
            q: String ,
            answer : Boolean
        }
    ],
    isCompleted : { type : Boolean , default : false}
}, {timestamps : true})


const dailyCheck = mongoose.model("DailyCheck", dailyCheckSchema);

export default dailyCheck;