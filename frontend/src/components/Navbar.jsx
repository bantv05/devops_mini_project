import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span>✅</span>
        <span>TodoApp</span>
      </div>
      <div className="navbar-links">
        <Link to="/"       className={pathname === '/'       ? 'active' : ''}>🏠 Trang chủ</Link>
        <Link to="/about"  className={pathname === '/about'  ? 'active' : ''}>👤 Thông tin</Link>
        <Link to="/health" className={pathname === '/health' ? 'active' : ''}>💚 Health</Link>
      </div>
    </nav>
  )
}

export default Navbar
