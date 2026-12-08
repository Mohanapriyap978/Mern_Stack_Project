const getController = (req,res)=>{
    res.status(200).json({
        message : "Get Route is working!"
    })
}

const postController = (req,res)=>{
    res.status(200).json({
       message : "Post Route is working!"
    })
}

const putController = (req,res)=>{
    res.status(200).json({
        message : "Put Route is working!"
    })
}

const deleteController = (req,res)=>{
    res.status(200).json({
        message : "Delete Route is working!"
    })
}
module.exports = {getController,postController,putController,deleteController}