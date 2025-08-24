import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { io } from 'socket.io-client'
import { playAlarmSound } from '../utils/alarmSound'
import '../Room.css'

const socket = io('http://localhost:3001')

export const Route = createFileRoute('/room/$roomId')({
  component: RoomPage,
})

function RoomPage() {
  const { roomId } = Route.useParams()
  const [roomData, setRoomData] = useState({ time: 300, isRunning: false })
  const roomKey = `room${roomId}`

  useEffect(() => {
    socket.emit('getRoomState', roomKey)

    socket.on(`roomState_${roomKey}`, (state) => {
      setRoomData(state)
    })

    socket.on('timerUpdate', ({ roomId: updatedRoomId, time }) => {
      if (updatedRoomId === roomKey) {
        setRoomData(prev => ({ ...prev, time }))
      }
    })

    socket.on('timerStatusUpdate', ({ roomId: updatedRoomId, isRunning }) => {
      if (updatedRoomId === roomKey) {
        setRoomData(prev => ({ ...prev, isRunning }))
      }
    })

    return () => {
      socket.off(`roomState_${roomKey}`)
      socket.off('timerUpdate')
      socket.off('timerStatusUpdate')
    }
  }, [roomKey])

  useEffect(() => {
    if (roomData.time === 0) {
      playAlarmSound()
    }
  }, [roomData.time])

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const handleStart = () => {
    socket.emit('startTimer', roomKey)
  }

  const handleStop = () => {
    socket.emit('stopTimer', roomKey)
  }

  const handleRestart = () => {
    socket.emit('restartTimer', roomKey)
  }

  return (
    <div className="room-page">
      <div className="room">
        <h2>Room {roomId}</h2>
        <div className={`timer ${roomData.time === 0 ? 'timer-expired' : ''} ${roomData.isRunning ? 'timer-running' : ''}`}>
          {formatTime(roomData.time)}
        </div>
        <div className="controls">
          <button 
            onClick={handleStart} 
            disabled={roomData.isRunning || roomData.time === 0}
            className="btn btn-start"
          >
            Start
          </button>
          <button 
            onClick={handleStop} 
            disabled={!roomData.isRunning}
            className="btn btn-stop"
          >
            Stop
          </button>
          <button 
            onClick={handleRestart}
            className="btn btn-restart"
          >
            Restart
          </button>
        </div>
      </div>
    </div>
  )
}