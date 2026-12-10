const app = require('./app');
const http = require('http');
const server=http.createServer(app);
const {Server} = require('socket.io');
const {parse} = require('cookie');
const jwt = require('jsonwebtoken');
const connectDB = require('./config/db');
const { truncateSync } = require('fs');
const io = new Server(server,{
    cors:{
        origin :true,
        methods:['GET','POST','PUT','DELETE'],
        credentials:true,
        allowedHeaders:["Content-Type","Authorization"]
    }
})

io.use((socket,next)=>{
    try{
        const token = parse(socket.handshake.headers.cookie).token;   
        if(!token){
            return next(new Error("Login First"))
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        socket.user = decoded;
        next();
        }catch(err){
            console.log("Auth Not Successfull");
            next(new Error("Internal Server Error"));
        }
})

io.on('connection',(socket)=>{
    console.log("User Connected"),
    console.log("user id:",socket.user.id);
    
    socket.on('sendMessage',(data)=>{
        console.log("Message Received")
        // io.emit('receiveMessage',{                          
        //     senderId:socket.user.id,
        //     message:data
        // });
        socket.broadcast.emit('receiveMessage',{                          
            senderId:socket.user.id,
            message:data
        });
    })

    
    // socket.emit('message',`Hello ${socket.id}`);
    // socket.on('welcome',(data)=>{
    //     console.log(data);
    // })
    socket.on('disconnect',()=>{
        console.log("User Disconnected:",socket.user.id);
    })
})
const PORT = process.env.PORT || 3000;
// server.listen(PORT,()=>{
//     console.log(`Server running on Port: http:localhost:${PORT}`);
// })

const connectServer = async()=>{
    try{
        await connectDB();
        server.listen(PORT,'0.0.0.0',()=>{
        console.log(`Server running on Port: http://localhost:${PORT}`);
        })
    }catch(err){
        console.log(err.message);
    }
}
connectServer();