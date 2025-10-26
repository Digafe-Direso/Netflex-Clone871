import React from 'react'
import "./Header.css"
import logo from "../../assets/images/netflix-logo.png"
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SearchIcon from '@mui/icons-material/Search';
const Header = () => {
  return (
    <div>
  <nav className="navbar">
      {/* Left Section */}
      <div className="nav-left">
        <img src={logo} alt="Netflix Logo" className="logo-img" />
        <ul className="nav-links">
          <li>Netflix</li>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>Latest</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>

      {/* Right Section */}
      <div className="nav-right">
        <ul>
          <li><NotificationsNoneIcon/></li>
          <li> <SearchIcon/></li>
          </ul>
    
      </div>
    </nav>
    </div>
  )
}

export default Header
