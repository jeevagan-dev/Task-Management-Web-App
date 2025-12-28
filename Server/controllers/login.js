import Users from "../models/User.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


const login = async (req,res) =>{
   
  if(!req.body.email || !req.body.password ) return res.status(400).json({msg : "Enter all required data"})
    try{
 const {email , password } = req.body;
 console.log(email)
        let findUser = await Users.findOne({email: email.toLowerCase()});
        if(!findUser) return res.status(404).json({msg:"user not found"});
        const decrypt = await bcrypt.compare(password, findUser.password);
        if(!decrypt) {
           return res.status(400).json({msg : "Email or Password Wrong"});
        }

        const token = jwt.sign({id: findUser._id } , process.env.SECRET_KEY , {expiresIn : "7d"} );
       return res.status(200).json(
        {msg : "Login Success" , token 
        , user: { id : findUser._id , name: findUser.name , email: findUser.email}});
    }
    catch(e){
          res.status(500).json({msg : "Server Error"});
    }

}

export default login;