import React from 'react'
import logo from '../../assets/logo.png' 
import { NavLink, useNavigate } from 'react-router-dom'
import "./Navbar.css"

const NavBar = () => {
  const navigate = useNavigate()

  const handleLogoClick = () => {
    navigate('/')   
  }

  return (
    <nav className="navbar">
      <div className="navbar-left" onClick={handleLogoClick}>
        <img 
          src={logo} 
          alt="KittySplit Logo" 
          className="navbar-logo" 
        />
      </div>

      {/* Right Side - Links */}
      <div className="navbar-right">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/create" className="nav-link">Create Kitty</NavLink>
        <NavLink to="/expenses" className="nav-link">Expenses</NavLink>
        <NavLink to="/balances" className="nav-link">Balances</NavLink>
      </div>
    </nav>
  )
}

export default NavBar
