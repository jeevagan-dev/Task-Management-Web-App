import jwt from "jsonwebtoken";

const auth = async (req,res,next)=>{
    const token = req.headers.authorization?.split(" ")[1];


    if(!token){
        return res.status(401).json({msg: "Access Denied"});
    }

    try{
        const decoded = jwt.verify(token ,process.env.SECRET_KEY );
        req.user = decoded.id;
        next();
    }
    catch(e){
        return res.status(401).json({msg: "Expired or invalid token"});
    }

}

export default auth;