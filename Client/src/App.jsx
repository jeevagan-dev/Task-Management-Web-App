import React from 'react'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import RegisterPage from './pages/RegisterPage'
import {BrowserRouter , Routes , Route} from "react-router-dom"
import { Toaster } from 'react-hot-toast'
import NavBar from './components/NavBar'
import AddGoals from './pages/AddGoals'
import ProtectedRoute from './components/ProtectedRoute'
import GoalDetailPage from './pages/GoalDetailPage'
import Footer from './components/Footer'

function App() {
  return (
    <div>  <Toaster/>
   <BrowserRouter>
     <NavBar />
   <Routes>
    
    <Route path="/login" element={<LoginPage />}/>
     <Route path="/" element={ <ProtectedRoute><DashboardPage /></ProtectedRoute>}/>
     <Route path="/register" element={<RegisterPage />}/>
    <Route path="/dashboard" element={ <ProtectedRoute><DashboardPage /></ProtectedRoute>}/>
    <Route path="/new" element={<ProtectedRoute> <AddGoals /> </ProtectedRoute> }/>
    <Route path="/goal/:id" element={<ProtectedRoute> <GoalDetailPage /> </ProtectedRoute> }/>


   </Routes>
     <Footer/>
   </BrowserRouter>
   </div>
  )
}

export default App