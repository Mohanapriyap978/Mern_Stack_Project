const app = require('./app');
const http = require('http');
const server=http.createServer(app);
const {Server} = require('socket.io');

const io = new Server(server,{
    cors:{
        origin : 'http://localhost:5174',
       // methods:['GET','POST']
        credentials:true
    }
})

io.on('connection',(socket)=>{
    console.log("User Connected"),
    console.log("user id:",socket.id);
    
    socket.on('sendMessage',(data)=>{
        console.log("Message Received")
        io.emit('receiveMessage',data);
    })
    
    // socket.emit('message',`Hello ${socket.id}`);
    // socket.on('welcome',(data)=>{
    //     console.log(data);
    // })
    socket.on('disconnect',()=>{
        console.log("User Disconnected:",socket.id);
    })
})
const PORT = process.env.PORT || 3000;
server.listen(PORT,()=>{
    console.log(`Server running on Port: http:localhost:${PORT}`);
})