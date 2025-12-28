import React from 'react'
import InputField from '../components/InputField'
import { useState } from 'react';
import {FaUser} from 'react-icons/fa'
import { MdEmail,MdPassword  } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { Toaster , toast } from 'react-hot-toast';
import axios from '../util/api.js'
function RegisterPage() {
      const [data , setData ] = useState({name: "" ,email: " " , password: "" , confirmPassword: ""});
    
      const [valid , setValid] = useState(true);
        const handleClick = (e) =>{
           setData({...data , [e.target.name] : e.target.value})
        }

         const handleValid = (e) =>{
           setData(data => {const updated = {...data , [e.target.name] : e.target.value};
           checkPwd(updated.password , updated.confirmPassword);
           return updated;
        })
        }

        const navigate = useNavigate();

        const checkPwd = (pwd , cPwd)=>{
             setValid(pwd == cPwd);

        }

        const loginPage = ()=>{
            navigate('/login')
        }
    
        const register = async (e)=>{
            e.preventDefault();
            if(data.name.length <= 2 || data.email == " " || data.password == " ") return toast.error("Enter all details");
            
            try {
                const res = await axios.post("/register" ,data);
                toast.success("Registered and Login now !")
            
               navigate("/login")
            } catch (error) {
                toast.error(error.response.data.msg)
                console.log(error.response)
            }
        }
  return (
       <div className="w-full  h-screen flex flex-col justify-center items-center">
            

      <div className='flex flex-col   border border-gray-400/50  shadow w-[90%] md:w-[30%] p-5 md:p-10 rounded-md'>
        <div className='flex flex-col justify-center items-center'>
            <FaUser className='text-5xl mt-2'/>
            <h1 className='text-2xl mt-2'>Register</h1>
        <p className='p-1.5 pb-4 text-gray-400'>Welcome to track your goals</p>
        </div>
        
      
      <form onSubmit={(e)=>register(e)}>
        <div className='flex justify-center rounded-md bg-gray-100 p-2 mt-2 mb-5'><FaUser className='text-3xl mr-2 text-gray-500' />
         <InputField className="" type="text" name="name"
          value={data.name} onChange={handleClick} placeholder="Name"/>
         </div>

        <div className='flex justify-center rounded-md bg-gray-100 p-2 mt-2 mb-5'><MdEmail className='text-3xl mr-2 text-gray-500' />
         <InputField className="" type="email" name="email"
          value={data.email} onChange={handleClick} placeholder="Email"/>
         </div>

        <div className='flex justify-center rounded-md bg-gray-100 p-2 mt-2 mb-5 '><MdPassword  className='text-3xl mr-2 text-gray-500'/> 
        <InputField type="password" name="password" 
        value={data.password} onChange={handleClick} placeholder="Password"/>
        </div>
         <div className='flex justify-center rounded-md bg-gray-100 p-2 mt-2  '><MdPassword  className='text-3xl mr-2 text-gray-500'/> 
        <InputField  type="password" name="confirmPassword" 
        value={data.confirmPassword} onChange={(e)=>{handleValid(e); checkPwd()}} placeholder="Confirm Password"/>
        </div>
{!valid && <p className=' text-red-500'>Password Not Macthed </p>}    
    <button 
        className='w-full mt-5 h-10 rounded-md 
       text-white bg-[#161515]/90 hover:bg-black duration-500 cursor-pointer'>Register</button>
</form>
         <div className='flex  flex-col justify-center items-center'>
            <h2 className='mt-2 mb-2'>or</h2>
    <button onClick={loginPage} className='border border-black rounded-md text-black w-full h-10 cursor-pointer transition duration-700 hover:bg-[#161515]/90 hover:text-white'>Already Acc Login Now</button>

         </div>
      </div>
    </div>
  )
}

export default RegisterPage