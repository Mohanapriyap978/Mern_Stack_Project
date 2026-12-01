const User = require('../models/User')
exports.userLogin = async(req,res,next) =>{
   try{
     const {email,password} = req.body;

     const userData = await User.findOne({email});
     //console.log(userData);
     if(!userData){
        return res.status(404).json({
            message:"User not Found"
        })
     }
     if(userData.password === password){
        return res.status(200).json({
            message:"Login Successful"
        })
     }
     res.status(401).json({
        message:"Invalid Password"
     })
   }catch(err){
    next(err);
   }
}

exports.userSignup = async(req,res,next) =>{
   try{
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(user){
            return res.status(401).json({
                message:"User already Exist"
            })
        }
        const newUser = await User.create({
            email,
            password
        });
        res.status(201).json({
            message:"User created Successfully",
            user : newUser
        })
   }catch(err){
     next(err);
   }
}