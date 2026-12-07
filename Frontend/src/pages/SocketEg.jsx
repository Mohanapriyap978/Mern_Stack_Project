import React,{useEffect} from 'react'
import { io } from 'socket.io-client'

const SocketEg = () => {
    useEffect(()=>{
       const socket =io('http://localhost:3000');
       socket.on('connect',()=>{
          console.log("Server Connected")
       })
       return ()=>{
        socket.disconnect();
       }
    },[]);
  return (
    <div>
        <h1>Socket -IO</h1>
    </div>
  )
}

export default SocketEg