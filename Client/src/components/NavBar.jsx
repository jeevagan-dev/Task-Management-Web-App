import React, { useState } from 'react'
import { SiGoogletasks } from "react-icons/si"
import { MdMenu, MdClose } from 'react-icons/md'
import { Link } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import { useNavigate } from 'react-router-dom'


function NavBar() {
  const { isAuth, logout } = useAuthStore();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogOut = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-full border-b-2 h-16 flex justify-between items-center px-6 bg-white shadow">
      
     
      <SiGoogletasks className="text-3xl" />

   
      <ul className="hidden md:flex gap-6 items-center font-medium">

        {isAuth && (
          <>
            <li><Link to="/dashboard">Home</Link></li>
            <li><Link to="/new">Add Task</Link></li>
            <button
              className="bg-red-500 py-1 px-3 text-white rounded-md hover:bg-black"
              onClick={handleLogOut}
            >
              Logout
            </button>
         
          </>
        )}
       
        {!isAuth && <li><Link to="/login">Login</Link></li>}
      </ul>

     
      <div className="md:hidden text-3xl cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <MdClose /> : <MdMenu />}
      </div>

 
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md py-4 flex flex-col items-center gap-6 md:hidden">

          {isAuth && (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link to="/new" onClick={() => setMenuOpen(false)}>Add Task</Link>
              <button
                className="bg-red-500 py-2 px-3 text-white rounded-md hover:bg-black"
                onClick={() => {
                  handleLogOut();
                  setMenuOpen(false);
                }}
              >
                Logout
              </button>
            </>
          )}

          {!isAuth && (
            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
          )}

        </div>
      )}

       
    </div>
  );
}

export default NavBar;
