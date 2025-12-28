import mongoose from 'mongoose';
import Users from './User.js';

const GoalSchema = new mongoose.Schema({
    userId : {type : mongoose.Schema.Types.ObjectId, ref: "Users",required : true },
    title : {
        type : String,
        required : true,
    },
    questions: [{type: String , required : true}],
    durationDays : { type : Number , required : true},
    startDate : {type: Date , required : true},
    endDate : {type : Date , required : true},

    completedDays : {type : Number , default : 0},
    missedDays : {type : Number , default : 0},

    currentStreak : {type:Number , default : 0},
    longestStreak : {type:Number , default : 0},
    lastCheckDate : {type: Date}
},{timestamps : true});


const Goal = mongoose.model("Goal" , GoalSchema);

export default Goal;