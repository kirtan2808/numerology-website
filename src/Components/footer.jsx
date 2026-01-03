import React from 'react'
import "../style/footer.css";
import { NavLink } from 'react-router-dom';
function Footer() {
  return (
    <>
    <div className="site-footer">
        <div class="footer-container">

    <div class="footer-box">
      <div class="footer-logo"><img src="logo5.png" alt="" /></div>
      <p>
        Ankveda is a numerology platform that helps you understand
        your life path, destiny, and inner strengths through the
        power of numbers.
      </p>
    </div>

    <div class="footer-box" id="quick-links">
      <h3>Quick Links</h3>
      <ul>
       <NavLink to="/">Home</NavLink>
       <NavLink to="/AboutUs">About</NavLink>
       <NavLink to="/Services">Service</NavLink>
       <NavLink to="/ContectUs">Contact</NavLink>
      </ul>
    </div>

    
    <div class="footer-box">
      <h3>Contact Us</h3>
      <p>Email: kirtan.905471@gmail.com</p>
      <p>Phone: +91 9104966810</p>
      <p>Location: India</p>
    </div>

  </div>

  
  <div class="footer-bottom">
    © 2025 Numero • All Rights Reserved
  </div>
    </div>
    </>
  )
}

export default Footer