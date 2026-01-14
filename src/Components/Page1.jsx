import React from 'react'
import "./page1.css"
import room from "../assets/BgRoom.svg"
import arrow from "../assets/Arrow.svg"
import white from "../assets/Whitebed1.svg"

const Page1 = () => {
  return (
    <div className="Page1Body">
      <div className="page1Inner">
        <div className="page1Div">
          <h1>Our Room</h1>
          <p>
            A world of <span>Choice</span>
          </p>
        </div>
        <div className="RoomsContainer">
          <div className="Room1Page">
            <div className="Room1Img">
              <button className="Room1ImgBtn">From USD 30/Night</button>
            </div>
            <div className="Room1ImgText1">
              2 Guest
              <div className="smallRoomText">
                <p>Small Room</p>
                <p className="smallBookText">
                  Book Now{" "}
                  <span>
                    <img src={arrow} alt="" />
                  </span>
                </p>
              </div>
            </div>
            <div className="Room2Img">
              <button className="Room1ImgBtn">From USD 130/Night</button>
            </div>
            <div className="Room1ImgText1">
              4 Guest
              <div className="smallRoomText">
                <p>Big Room</p>
                <p className="smallBookText">
                  Book Now{" "}
                  <span>
                    <img src={arrow} alt="" />
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="Room2Page">
            <button className="Room1ImgBtn">From USD 30/Night</button>
          </div>
          <div className="Room3Page">
            <div className="Room3Img1">
              <div className="whitebed1">
                {/* <iframe
                  width="400"
                  height="250"
                  src="https://www.youtube.com/embed/BeccmzzRwXo?si=oZmvEmAsWPtKeo-p"
                  title="YouTube video player"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe> */}
                 <img src={white} alt="" className="whitebed" /> 
              </div>
            </div>
            <div className=''></div>
            <div></div>
            <div></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page1