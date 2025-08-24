import { createRootRoute, Outlet, Link } from '@tanstack/react-router'
import '../App.css'

export const Route = createRootRoute({
  component: () => (
    <div className="App">
      <nav className="nav-header">
        <h1>Timer Rooms</h1>
        <div className="nav-links">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/room/1" className="nav-link">
            Room 1
          </Link>
          <Link to="/room/2" className="nav-link">
            Room 2
          </Link>
          <Link to="/room/3" className="nav-link">
            Room 3
          </Link>
        </div>
      </nav>
      <Outlet />
    </div>
  ),
})