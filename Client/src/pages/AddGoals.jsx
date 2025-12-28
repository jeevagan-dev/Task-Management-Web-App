import React, { useState } from 'react'
import useAuthStore from '../store/authStore'
import { FaSmileWink } from 'react-icons/fa';
import InputField from '../components/InputField';
import toast from 'react-hot-toast';
import API from '../util/api';
import { useNavigate } from 'react-router-dom';

function AddGoals() {
    const {user} = useAuthStore();
    const [title , setTitle] = useState("");
    const [duration , setDuration] = useState();
    const [addQuestions , setAddQuestions] = useState("");
    const [questions , setQuestions ] = useState([]);

    const navigate = useNavigate();


    const handleAddQuestions = (e,q) => {
        e.preventDefault();
       if(!q || q.trim() === "") return toast.error("Add a valid question");
       
       setQuestions((prev)=> [...prev ,q.trim() ])
       setAddQuestions("")
       console.log(questions);
    }



    const handleSubmitdata = async (e) =>{
        e.preventDefault();
        console.log(user._id);
        if(title.trim() ==="" || duration ==="" || questions.length === 0) return toast.error("Enter All details");

        try {
        const startDate = new Date().toISOString().slice(0,10);
        const data = {userId:user._id ,title,durationDays: parseInt(duration) ,startDate,questions}
        const res = await API.post('/goals/create',data);
        toast.success("Goal Added ")
        navigate("/dashboard");
        } catch (error) {
            console.error(error);
            toast.error(error)
        }
    }

    if (!user) {
  return <div className="text-center p-5">Loading user...</div>;
}

  return (
    <div className='flex flex-col mt-5 w-full min-h-[90vh] justify-center items-center'>
        <div className='flex m-2 flex-col rounded-2xl border border-gray-400/50 shadow justify-center items-center w-[80%] md:max-w-[60%]   '>
            <FaSmileWink className='text-4xl text-black/70 md:text-6xl m-5'/>
            <h1 className='text-lg md:text-2xl pb-4 '>Set Your goal and track it.</h1>
            <form className='w-[90%] text-[16px] md-text-[20px] mb-20'> 
                <div className="flex justify-center rounded-md bg-gray-100 p-2 mt-2 mb-5 ">
            <p className=" mr-2 text-gray-500 font-bold">Title</p>
            <InputField
              type="text"
              name="title"
              value={title}
              onChange={(e)=>{setTitle(e.target.value)}}
              placeholder="Enter Title"
            />
          </div>
           <div className="flex justify-center rounded-md bg-gray-100 p-2 mt-2 mb-5 ">
            <p className=" mr-2 text-gray-500 font-bold">Duration</p>
            <InputField
              type="number"
              name="duration"
              value={duration}
              onChange={(e)=>{setDuration(e.target.value)}}
              placeholder="Enter Duration in days"
              
            />
          </div>
          <div className='flex flex-1 items-center gap-2'>
            <div className="flex flex-1 items-center justify-center rounded-md bg-gray-100 p-2 mt-2 mb-5 ">
            <p className=" mr-2 text-gray-500 font-bold">Add_Task</p>
            <InputField
              type="text"
              name="question"
              value={addQuestions}
              onChange={(e)=>{setAddQuestions(e.target.value)}}
              placeholder="Enter details of task"
            
            />
          </div>
          <button onClick={(e)=>handleAddQuestions(e,addQuestions)} className=' whitespace-nowrap bg-red-500 mt-2 mb-5 py-2 px-4 transition duration-500 hover:bg-red-400 rounded-md cursor-pointer text-white'>Add</button>
          </div>
           <button onClick={(e)=>handleSubmitdata(e)} className='mt-3 px-4 py-2 bg-blue-600 text-white  rounded-md font-medium hover:bg-blue-700 transition cursor-pointer'>Set Goal</button>
         
            </form>
        </div>

         <div className="flex m-10 flex-col rounded-md bg-gray-100 p-2 shadow  w-[80%] md:max-w-[60%]  ">
            <p className=" mr-2 text-gray-500 font-bold">Added Question</p>
            {questions.length > 0 && questions.map((q,idx)=>{
           return ( <InputField 
            key={idx}
              type="text"
              name="addquest"
              value={(idx+1 + "." + q)}
              readonly
            />)
            })}
          </div>
    </div>
  )
}

export default AddGoals