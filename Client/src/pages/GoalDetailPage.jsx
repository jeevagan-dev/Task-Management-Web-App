import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Calendar from "react-calendar";
import API from "../util/api";
import "react-calendar/dist/Calendar.css";
import toast from "react-hot-toast";

export default function GoalDashboard() {
  const { id } = useParams();

  const [goal, setGoal] = useState(null);
  const [completedDates, setCompletedDates] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);

 
  useEffect(() => {
    const loadGoal = async () => {
      const res = await API.post("/goals/specific", { _id: id });
      const g = res.data.data;
      setGoal(g);

      setAnswers(g.questions.map(q => ({ question: q, answer: false })));
    };

    const loadCalendar = async () => {
      const res = await API.get(`/goals/${id}`);
      const dates = res.data.filter(d => d.isCompleted).map(d => d.date);
      setCompletedDates(dates);
    };

    loadGoal();
    loadCalendar();
  }, [id,submitted]);

  const toggleAnswer = (index) => {
    setAnswers(prev =>
      prev.map((a, i) => (i === index ? { ...a, answer: !a.answer } : a))
    );
  };

  const submitCheckin = async () => {
    const today = new Date().toISOString().split("T")[0];

    try {
      const res = await API.post(`/goals/${id}/checkin`, {
        date: today,
        answers,
      });

      setSubmitted(true);
      toast.success(res.data.isCompleted ? "Great job! Completed!" : "Some tasks incomplete.");
    } catch (err) {
      toast.error("Already checked in today.");
    }
  };

  if (!goal) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="w-full flex justify-center px-4 py-10">
      <div className="w-full max-w-4xl space-y-10">


        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h1 className="text-2xl font-bold">{goal.title}</h1>
          <p className="text-gray-600 mt-1">
            {goal.completedDays+goal.missedDays } / {goal.durationDays} days completed
          </p>

  
          <div className="w-full bg-gray-200 h-2 rounded-full mt-4 overflow-hidden">
            <div
              className="h-2 bg-green-500 rounded-full overflow-hidden "
              style={{ width: `${((goal.completedDays+goal.missedDays) / goal.durationDays) * 100}%` }}
            ></div>
          </div>
        </div>

     
       <div className="bg-white p-0 rounded-2xl shadow-md overflow-hidden">
          <h2 className="font-semibold text-lg mb-3">Your Calendar</h2>
          <Calendar
  className="full-calendar"
  tileClassName={({ date }) =>
    completedDates.includes( date.toLocaleDateString("en-CA"))
      ? "completed-day"
      : null
  }
/>
        </div>

  
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="font-semibold text-lg mb-4">Today’s Questions</h2>

          {answers.map((item, index) => (
            <label key={index} className="flex items-start gap-3 mb-3">
              <input
                type="checkbox"
                checked={item.answer}
                onChange={() => toggleAnswer(index)}
                className="mt-1"
              />
              <span>{item.question}</span>
            </label>
          ))}

          {!submitted ? (
            <button
              onClick={submitCheckin}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg"
            >
              Submit Today’s Check-In
            </button>
          ) : (
            <p className="text-green-600 font-semibold mt-3">✓ Submitted</p>
          )}
        </div>

       
        <div className="bg-white p-6 rounded-2xl shadow-md space-y-2">
          <h2 className="font-semibold text-lg mb-3">Goal Analytics</h2>

          <p><strong>Start:</strong> {new Date(goal.startDate).toLocaleDateString()}</p>
          <p><strong>End:</strong> {new Date(goal.endDate).toLocaleDateString()}</p>
          <p><strong>Missed Days:</strong> {goal.missedDays}</p>
          <p><strong>Current Streak:</strong> 🔥 {goal.currentStreak} days</p>
          <p><strong>Longest Streak:</strong> 💪 {goal.longestStreak} days</p>
        </div>

      </div>
    </div>
  );
}
