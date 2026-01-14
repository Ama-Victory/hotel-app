import React from 'react'
import "./Selection.css"
import checkin from "../assets/ChecInIcon.svg"
import checkOut from "../assets/CheckOutIcon.svg"
const Selection = () => {
  return (
    <div className="HeroSelection">
      <div className="EleganceText">
        <div className="EleganceHotelTextDiv">
          <h1>Elegance Hotel</h1>
        </div>
        <div className="UniqueTextDiv">
          <p className="UniqueText">A UNIQUE EXPERIENCE</p>
          <p className="UniqueText">WHERE TO STAY</p>
        </div>
      </div>
      <div className="EleganceCheckIns">
        <div className="CheckInsText">
          <div className="checkInIcon">
            <p>Check-In</p>
            <img src={checkin} alt="" />
          </div>

          <div className="checkInIcon">
            <p>Check-Out</p>
            <img src={checkin} alt="" />
          </div>
          <div className="checkInIcon">
            <p>Check-In</p>
            <img src={checkOut} alt="" />
          </div>
          <div className="checkInIcon">
            <p>Check-In</p>
            <img src={checkOut} alt="" />
          </div>
        </div>
        <div className="CheckInSearch">
          <button className="btnSearch">Search</button>
        </div>
      </div>
    </div>
  );
}

export default Selection