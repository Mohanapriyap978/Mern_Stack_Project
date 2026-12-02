const File = require('../models/File')
const cloudinary = require('../config/cloudinary')
const diskUpload = async(req,res,next) =>{
    try
    {
        if(!req.file)
        {
            return res.status(404).json({
                message : "File Not Uploaded"
            })
        }
        const file = await File.create({
            fileName : req.file.filename,
            fileUrl : `http://localhost:${process.env.PORT}/uploads/${req.file.filename}`,
            fileType : req.file.mimetype ,// jp.. or pn..
            fileSize : req.file.size 
        })
        res.status(201).json({
            message : "File Created Successfully",
            file
        })
    }
    catch(err)
    {
        next(err);
    }
}
const cloudinaryUpload = async(req,res,next) =>{
    try{
        if(!req.file){
            res.status(400).json({
                message : "Please select your file"
            })
        }

        const result = new Promise((resolve,reject)=>{
            const stream = cloudinary.uploader.upload_stream({folder : "Todo"},
                (error,result)=>{
                    if(error){
                        reject(error);
                    }
                    else{
                        resolve(result);
                    }
                }
            )
            stream.end(req.file.buffer)
        })

        const file = await File.create({
            fileName : req.file.originalname,
            fileUrl : result.secure_url,
            fileType : req.file.mimetype,
            fileSize : req.file.size
        })
        res.status(201).json({
            message : "File Created Successfully",
            file
        })
    }
    catch(err){
        next(err);
    }

}
module.exports = {diskUpload,cloudinaryUpload};