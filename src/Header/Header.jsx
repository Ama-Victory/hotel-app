import React from 'react'
import './header.css'

const Header = () => {
  return (
    <div className="headerBody">
      <div className="headerInner">
        <div className="headerLogo">
            <img src="" alt="" />
            <p>Elegance Hotel</p>
        </div>
        <nav className="headerNavs">
          <ul className='listTags'>
            <li>Home</li>
            <li>About</li>
            <li>Room & Suites</li>
          </ul>
        </nav>
        <div className="headerForm">
          <button className="btnLogin">Login</button>
          <button className="btnSignUp">Sign Up</button>
        </div>
      </div>
    </div>
  );
}

export default Header