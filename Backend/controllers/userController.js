const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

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
     const isMatch =await bcrypt.compare(password,userData.password);
     if(!isMatch){
        return res.status(400).json({
            message:"Invalid Password"

        })
     }
     const token = jwt.sign(
        {
          id:userData._id,
          email:userData.email,
          role:userData.role
        },
        process.env.JWT_SECRET,{expiresIn:'1d'}
    )

    res.cookie('token',token,{
        httpOnly:true,
       // secure:process.env.NODE_ENV === 'production', 
       secure:true,
       sameSite:'none',
       // sameSite:'lax',
        maxAge:24*60*60*1000 // 1 day
    })
     res.status(200).json({
        message:"Login Successful",
        user : {
            id:userData._id,
            email:userData.email,
            role:userData.role
        }
        
     })
    //  if(userData.password === password){
    //     return res.status(200).json({
    //         message:"Login Successful"
    //     })
    //  }
    //  res.status(401).json({
    //     message:"Invalid Password"
    //  })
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
        const hashPassword = await bcrypt.hash(password,10);
        const newUser = await User.create({
            email,
            password: hashPassword
        });
        res.status(201).json({
            message:"User created Successfully",
            user : newUser
        })
   }catch(err){
     next(err);
   }
}