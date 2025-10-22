import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { io } from 'socket.io-client';
const socket = io("http://localhost:3000");

const App = () => {

  const [msg,setMsg] = useState("");
  const [data, setData] = useState([]);

  const sendmsg = () =>{
    socket.emit('chat message', msg);
  }

  useEffect(() =>{
    socket.on('chat message', (msg)=>{
      setData((prev)=>([...prev,msg]))
    })

    return () =>{
      socket.off('chat message')
    }
  },[])

  return (
    <div>
      <input type="text" onChange={(e)=>setMsg(e.target.value)}/>
      <button onClick={sendmsg}>Send</button>

      {data.map((value, index)=>(
        <h1 key={index}>{value}</h1>
      ))}
    </div>
  )
}

export default App