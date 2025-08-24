import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="home-page">
      <h2>Select a Room</h2>
      <div className="rooms-grid">
        <Link to="/room/1" className="room-card">
          <h3>Room 1</h3>
          <p>Click to enter Room 1</p>
        </Link>
        <Link to="/room/2" className="room-card">
          <h3>Room 2</h3>
          <p>Click to enter Room 2</p>
        </Link>
        <Link to="/room/3" className="room-card">
          <h3>Room 3</h3>
          <p>Click to enter Room 3</p>
        </Link>
      </div>
    </div>
  )
}