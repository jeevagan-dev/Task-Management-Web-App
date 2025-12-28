import Goal from "../models/Goal.js";
import dailyCheck from "../models/DailyCheck.js";

const getDaysDiff = (from, to) => {
  const d1 = new Date(from);
  const d2 = new Date(to);
  const oneDayMs = 1000 * 60 * 60 * 24;

  const diffMs = d2.getTime() - d1.getTime();
  
  return Math.floor(diffMs / oneDayMs);
};


const goal = async (req,res) => {
    const { userId ,title , questions , durationDays , startDate} = req.body;

    const start = new Date(startDate);
    const end = new Date(start);

    end.setDate(start.getDate() + durationDays);

    const pushGoal = await Goal.create({
        userId,
        title,
        questions,
        durationDays,
        startDate,
        endDate : end ,
        currentStreak : 0,
        longestStreak : 0,
        completedDays:0,
        missedDays:0,
        lastCheckDate: startDate
    })

    res.json(pushGoal);
}

const Check = async (req,res) => {
    const {goalId} = req.params ;
    const {date , answers} = req.body;

    console.log(date)
    const existingCheck = await dailyCheck.findOne({ goalId, date });
  if (existingCheck) {
    return res
      .status(400)
      .json({ msg: "Already checked in for this date", isCompleted: existingCheck.isCompleted });
  }


    const goalData = await Goal.findById(goalId);



     const checkDate = new Date(date);

 
  if (goalData.lastCheckDate) {
    const gapDays = getDaysDiff(goalData.lastCheckDate, checkDate);
    if (gapDays > 1) {
     
      goalData.missedDays += (gapDays - 1);
      goalData.currentStreak = 0; 
    }
  }


    const isCompleted = answers.every(a => a.answer === true);

    await dailyCheck.create({
        goalId,
        date,
        questions : answers,
        isCompleted
    })

    if(isCompleted) {
        goalData.completedDays += 1;
        goalData.currentStreak +=1;
        goalData.longestStreak = Math.max(goalData.longestStreak , goalData.currentStreak);

    }
    else{
        goalData.missedDays += 1;
        goalData.longestStreak = 0;
    }

     goalData.lastCheckDate = checkDate;
    await goalData.save();

    res.status(200).json({msg : "success" , isCompleted});
}

const getUserGoals = async (req,res) =>{
    const {userId} = req.body;

    const fetchUserGoals = await Goal.find({userId});

    res.json({msg: "Success",fetchUserGoals})
}

const getSpecificGoal = async (req, res) => {
  try {
    const { _id } = req.body;
    console.log(_id);

    const fetchUserGoals = await Goal.findById(_id);

    console.log(fetchUserGoals); // You already see correct output here

    return res.json({
      msg: "Success",
      data: fetchUserGoals,   // <-- RETURN AS "data"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server error" });
  }
};


const getCalender = async (req,res) => {
    const {goalId } =req.params;

    const days = await dailyCheck.find({goalId});
   console.log(goalId)
    res.json(days);
}

export {goal,Check,getUserGoals,getCalender,getSpecificGoal}