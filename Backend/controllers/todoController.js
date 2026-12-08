const Todo = require('../models/Todo')
const auditLogger = require('../utils/auditLogger');

exports.getTodo =async (req,res,next)=>{
   try{
     const data = await Todo.find({user:req.user.id});
     res.status(200).json(data);
   }
   catch(err){
    next(err);
   }
}

exports.getTodoById = async(req,res,next)=>{
   try{
      //const id=await req.params.id;
      const data = await Todo.findById({ _id: req.params.id, user: req.user.id });
      if(!data){
         res.status(404).json({
            message:"Task Not Found"
         })
      }
      res.status(200).json(data)
   }catch(err){
      next(err);
   }
}

exports.createTodo = async(req,res,next)=>{
    try{
      // const newTask =new Todo(req.body);
      // const data = await newTask.save();
      const {task,completed} = req.body;
      const data = await Todo.create({
         user:req.user.id,
         task         
      })
      res.status(201).json(data);
   }catch(err){
      next(err);
   }
}

exports.editTodo = async(req,res,next)=>{
   try{
    const data = await Todo.findByIdAndUpdate({ 
      _id: req.params.id,
       user: req.user.id 
      }, req.body,
      { new: true,runValidators: true });

      if(!data){
         res.status(404).json({
            message:"Task Not Found"
         })
      }

    res.status(200).json(data);
   }catch(err){
     next(err);
   }
}

exports.deleteTodo = async(req,res,next)=>{
   try{
    const data =await Todo.findByIdAndDelete({ 
      _id: req.params.id,
       user: req.user.id 
      });

      if(!data){
         auditLogger.warn({
            userId : req.user.id,
            action : "DELETE_TODO",
            resourceId : req.params.id,
            status : "FAILED"
         })
         return res.status(404).json({
            message:"Task Not Found"
         })
      }
      auditLogger.info({
         userId : req.user.id,
         action : "DELETE_TODO",
         resourceId : data._id,
         status : "SUCCESS"
      })
    res.status(204).json({
        message:"Task Deleted Successfully"
    })
   }catch(err){
      next(err);
   }
}