import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <div><nav>
  <div className="logo">
    {/* <h1>Health<span className="text-gradient">Care</span></h1> */}
    <ul className="nav-links nav-links-left">
      <li>
        <h1>StayHealthy</h1>
        {/* <i className="fa-solid fa-hand-holding-medical" style={{ color: '#a003de', width: '100px', height: '100px' }}></i> */}
        <img
          src="/Img/hand-holding-medical-solid.png"
          alt="Logo"
          className="logo-image"
          width="36"
          height="36"
        />
      </li>
    </ul>
  </div>
  <ul className="nav-links nav-links-center">
    <li><a href="#home">Home</a></li>
    <li><a href="#appointments">Appointments</a></li>
    <li><a href="#blog">Health Blog</a></li>
    <li><a href="#reviews">Reviews</a></li>
  </ul>
  <ul className="nav-links nav-links-right">
    <li>
      <a href="../Sign_Up/Sign_Up.html">
        <button className="nav-button">Sign Up</button>
      </a>
    </li>
    <li>
      <a href="../Login/Login.html">
        <button className="nav-button">Login</button>
      </a>
    </li>
  </ul>
</nav>
</div>
  )
}

export default Navbar