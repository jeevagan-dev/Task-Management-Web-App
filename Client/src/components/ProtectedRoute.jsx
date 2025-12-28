import React from 'react'
import { useState,useEffect } from "react";
import API from '../util/api';
import { Navigate } from 'react-router-dom';


function ProtectedRoute({children}) {
    const [valid , setValid] = useState(null);

   useEffect(()=>{
      const verify = async ()=>{
        const token = localStorage.getItem("token");
        if(!token) return setValid(false);
        try{
          const check =  await API.get('/auth');
            console.log(check)
            setValid(true);
            console.log(valid)
        }
        catch(e){
            localStorage.removeItem("token");
            setValid(false);
        }
      }

      verify()
   },[])

   if (valid === null) return <h2>Loading...</h2>
   if(valid === false ) return <Navigate to='/login' replace />


  return children;
}

export default ProtectedRoute