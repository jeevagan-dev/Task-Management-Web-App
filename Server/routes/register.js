import express from 'express';
import registerUser from '../controllers/register.js';
import login from '../controllers/login.js';
import auth from '../middleware/auth.js';
import Users from '../models/User.js';

const route = express.Router();

route.post('/register' , registerUser);
route.post('/login' , login);
route.get('/auth',auth,(req,res)=>{ res.status(200).json({user: true})})
route.get('/check',auth, async (req,res)=>{
    try{
        const fetchUser = await Users.findById(req.user).select("-password");
         res.status(200).json(fetchUser);
    }
    catch(e){
 res.status(400).json({msg:"something went wrong"});
    }
   
})

export default route;