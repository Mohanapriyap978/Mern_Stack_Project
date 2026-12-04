const {openRouter} = require("../config/ai");

const askOpenRouter =async(req,res)=>{
   try{
      const {question} =req.body;

      if(typeof question !== 'string' || !question.trim()){
        return res.status(404).json({
            message : "Enter the question"
        })
      }
      const response = await openRouter.chat.completions.create({
        model:"nvidia/nemotron-3-ultra-550b-a55b:free",
        messages:[
            {
                role:'user',
                content:question
            }
        ]
      })

      res.status(200).json({
        success:true,
        message:response.choices[0].message.content
      })

   }catch(err){
    res.status(500).json({
        success : false,
        message:"API Fetch Failed"
    })
   }
}

module.exports = {askOpenRouter};