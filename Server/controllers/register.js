import Users from "../models/User.js"
import bcrypt from 'bcrypt'


const registerUser = async (req ,res) =>{
   let {name ,email,password } = req.body;
   console.log(req.body)
     if(!name || !email || !password ) return  res.status(400).json({msg:"Please Enter All required details."});
    try {
        const findUser = await Users.findOne({email:email.toLowerCase()});
        password = await bcrypt.hash(password , 10);
        if(findUser) return  res.status(400).json({msg:"User Already Exist"});
        const newUser = new Users({name ,email : email.toLowerCase() ,password} );
        await newUser.save();
        res.status(201).json({msg:"User registered"});
    } catch (error) {
          res.status(500).json({msg:"server error"});
    }

}

export default registerUser;