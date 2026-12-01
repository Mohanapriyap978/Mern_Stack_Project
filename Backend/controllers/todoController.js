const Todo = require('../models/Todo')
exports.getTodo =async (req,res,next)=>{
   try{
     const data = await Todo.find();
     res.status(200).json(data);
   }
   catch(err){
    next(err);
   }
}

exports.getTodoById = async(req,res,next)=>{
   try{
      //const id=await req.params.id;
      const data = await Todo.findById(req.params.id);
      res.status(200).json(data)
   }catch(err){
      next(err);
   }
}

exports.createTodo = async(req,res,next)=>{
    try{
      const newTask =new Todo(req.body);
      const data = await newTask.save();
      res.status(201).json(data);
   }catch(err){
      next(err);
   }
}

exports.editTodo = async(req,res,next)=>{
   try{
    const data = await Todo.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.status(200).json(data);
   }catch(err){
     next(err);
   }
}

exports.deleteTodo = async(req,res,next)=>{
   try{
    await Todo.findByIdAndDelete(req.params.id);
    res.status(204).json({
        message:"Task Deleted Successfully"
    })
   }catch(err){
      next(err);
   }
}