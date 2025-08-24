// start programming~

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: ["http://localhost:3000", "http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Room states stored in memory
const roomStates = {
  room1: { time: 300, isRunning: false },
  room2: { time: 300, isRunning: false },
  room3: { time: 300, isRunning: false }
};

// Timer intervals
const intervals = {};

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  // Send all rooms state
  socket.on('getRoomsState', () => {
    console.log('Getting all rooms state');
    socket.emit('roomsState', roomStates);
  });
  
  // Send individual room state
  socket.on('getRoomState', (roomId) => {
    console.log(`Getting state for ${roomId}:`, roomStates[roomId]);
    if (roomStates[roomId]) {
      socket.emit(`roomState_${roomId}`, roomStates[roomId]);
    }
  });
  
  socket.on('startTimer', (roomId) => {
    console.log(`Starting timer for ${roomId}`);
    if (!roomStates[roomId].isRunning && roomStates[roomId].time > 0) {
      roomStates[roomId].isRunning = true;
      
      intervals[roomId] = setInterval(() => {
        if (roomStates[roomId].time > 0) {
          roomStates[roomId].time--;
          io.emit('timerUpdate', { roomId, time: roomStates[roomId].time });
          
          if (roomStates[roomId].time === 0) {
            console.log(`${roomId} timer expired!`);
            clearInterval(intervals[roomId]);
            roomStates[roomId].isRunning = false;
            io.emit('timerStatusUpdate', { roomId, isRunning: false });
          }
        }
      }, 1000);
      
      io.emit('timerStatusUpdate', { roomId, isRunning: true });
    }
  });
  
  socket.on('stopTimer', (roomId) => {
    console.log(`Stopping timer for ${roomId}`);
    if (intervals[roomId]) {
      clearInterval(intervals[roomId]);
      delete intervals[roomId];
    }
    roomStates[roomId].isRunning = false;
    io.emit('timerStatusUpdate', { roomId, isRunning: false });
  });
  
  socket.on('restartTimer', (roomId) => {
    console.log(`Restarting timer for ${roomId}`);
    if (intervals[roomId]) {
      clearInterval(intervals[roomId]);
      delete intervals[roomId];
    }
    roomStates[roomId] = { time: 300, isRunning: false };
    io.emit('timerUpdate', { roomId, time: 300 });
    io.emit('timerStatusUpdate', { roomId, isRunning: false });
  });
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});