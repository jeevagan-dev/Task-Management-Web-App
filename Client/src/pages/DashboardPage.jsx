import React from 'react'
import { useEffect,useState} from 'react'
import { useNavigate ,Link } from 'react-router-dom';
import API from '../util/api';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';

function DashboardPage() {
    const {logout , isAuth, setUser ,user } = useAuthStore();
    const [userData ,setUserData] = useState([]);
    const [completed ,setCompleted] = useState(0)
    const navigate = useNavigate();

    useEffect(() => {
     const fetchUser = async ()=>{
        try{
        const token = localStorage.getItem("token");
        if (!token || !isAuth) return navigate('/login');
        const res = await API.get("/check",{
            headers:{
                Authorization: `Bearer ${token}`,
            }
        })
        
        setUser(res.data);

        try {
          const userDetails = {userId : res.data._id}
          const getData = await API.post("/goals",userDetails);
          setUserData(getData.data.fetchUserGoals);
          console.log(getData.data.fetchUserGoals)
        } catch (error) {
          console.log(error);
        }
     }
     catch(e){
        toast.success("Something went wrong")
          if (e) return navigate('/login');
     }
     }

     fetchUser()
    },[])

    const handleLogOut = ()=>{
        logout();
        navigate('/login')
    }

    const handleGoal = (data)=>{
      navigate(`/goal/${data}`)
    }

  return (
    <div className='p-2 md:px-10 w-full min-h-screen'>
        {user && <div className='mt-5 '> Hey, <span className='font-bold text-2xl'>{user.name} 👋🏻</span> </div>}
       <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
         {userData.map((data , idx) => (
          <div key={idx} className='flex border flex-col m-5 p-5 rounded-2xl'> 
            <p className='font-bold text-lg py-2'>{data.title}</p>
            <div className='w-full rounded-full h-3 mt-1 mb-2 overflow-hidden bg-gray-200'>
              <div className='h-3 w-full  rounded-full' style={{width : `${((data.completedDays+data.missedDays)  / data.durationDays) * 100}%`,
            backgroundColor : ((data.completedDays+data.missedDays)  / data.durationDays) * 100 < 50 
            ? "#f59e0b" : "#16a34a"
            }} ></div>
            </div>
            <div className='text-sm py-2 flex justify-between'>
              <p>Completed Days: {data.completedDays <= 9 ? ("0"+(data.completedDays+data.missedDays) ) : (data.completedDays+data.missedDays ) }</p>
            <p>Remaining: {data.durationDays-(data.completedDays+data.missedDays )} </p>
            </div>
            <p className='font-semibold'>
              Goal Status: {data.durationDays-data.completedDays > 0 ?
               ( <span className='text-green-600 '>Inprocess</span>) :
               ( <span className='text-red-600'>Ended</span> ) }
               
               </p>
          <button onClick={()=>handleGoal(data._id)} className="mt-3 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg font-medium hover:bg-blue-700 transition cursor-pointer">
            View
          </button>
          </div>
        ))}
        
       </div>
       {userData.length === 0 && (
  <div className='w-full h-[80vh] flex flex-col justify-center items-center'>
    <h1 className='font-bold text-2xl mb-2'>No Goal found!</h1>
    <Link className='py-2 px-4 bg-red-500 text-white rounded-md' to="/new">
      Add Task
    </Link>
  </div>
)}

    </div>
  )
}

export default DashboardPage