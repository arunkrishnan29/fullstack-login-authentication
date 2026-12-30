import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { PAGES } from '../config/roles'

function Navbar() {
  const { user, logout } = useAuth()

  const links = PAGES.filter((page) => page.roles.includes(user.role))

  return (
    <nav className="navbar">
      <div className="Rolename">
      <span className="navbar-role">Role: {user.role}</span>
      </div>
      {links.map((page) => (
        <NavLink key={page.path} to={page.path} className="navbar-link">
          {page.label}
        </NavLink>
      ))}

      <button className="logout-button" onClick={logout}>Logout</button>
    </nav>
  )
}

export default Navbar