const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { 
  cors: {
    origin: ["http://localhost:5173"]
  }
 });

io.on('connection', (socket) => {
  console.log('a user connected'+socket.id);


  socket.on('chat message', (msg) => {
    io.emit('chat message', msg);
  });


  socket.on('disconnect', () => {
    console.log('user disconnected'+socket.id);
  });
});

httpServer.listen(3000,()=>{
    console.log("Server is running on http://localhost:3000");
});