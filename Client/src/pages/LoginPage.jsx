import React from "react";
import InputField from "../components/InputField";
import { useState } from "react";
import axios from "../util/api.js";
import { Navigate, useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { MdEmail, MdPassword } from "react-icons/md";
import toast from "react-hot-toast";
import { useEffect } from "react";
import useAuthStore from "../store/authStore.js";

function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuth,setUser } = useAuthStore();
  
  useEffect(() => {
   if (isAuth) return navigate("/dashboard");
  }, [isAuth,navigate]);

  const [data, setData] = useState({ email: "", password: "" });
  const handleClick = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const loginform = async (e) => {
    e.preventDefault();
    if (data.email == "" || data.password == "")
      return alert("Enter all details");
    try {
      const res = await axios.post("/login", data);
      login(res.data.token);
      setUser(res.data.user)
      toast.success("Login Success " + res.data.user.name);
      console.log(res.data);
    } catch (error) {
      toast.error(error.response.data.msg);
      console.log(error.response.data);
    }
  };

  return (
    <div className="w-full  h-screen flex flex-col justify-center items-center">
      <div className="flex flex-col   border border-gray-400/50  shadow w-[90%] md:w-[30%] p-5 md:p-10 rounded-md">
        <div className="flex flex-col justify-center items-center">
          <FaUser className="text-5xl mt-2" />
          <h1 className="text-2xl mt-2">Login</h1>
          <p className="p-1.5 pb-4 text-gray-400">
            Welcome back to track your goals
          </p>
        </div>

        <form onSubmit={(e) => loginform(e)}>
          <div className="flex justify-center rounded-md bg-gray-100 p-2 mt-2 mb-5">
            <MdEmail className="text-3xl mr-2 text-gray-500" />
            <InputField
              className=""
              type="email"
              name="email"
              value={data.email}
              onChange={handleClick}
              placeholder="Email"
            />
          </div>

          <div className="flex justify-center rounded-md bg-gray-100 p-2 mt-2 mb-5 ">
            <MdPassword className="text-3xl mr-2 text-gray-500" />
            <InputField
              type="password"
              name="password"
              value={data.password}
              onChange={handleClick}
              placeholder="Password"
            />
          </div>

          <button
            className="w-full h-10 rounded-md 
       text-white bg-[#161515]/90 hover:bg-black duration-500 cursor-pointer"
          >
            Login
          </button>
        </form>
        <div className="flex flex-col justify-center items-center">
          <h2 className="mt-2 mb-2">or</h2>
          <button
            onClick={() => navigate("/register")}
            className="border border-black rounded-md text-black w-full h-10 cursor-pointer transition duration-700 hover:bg-[#161515]/90 hover:text-white"
          >
            Register New Acount
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
