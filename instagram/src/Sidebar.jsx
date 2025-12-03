import React from 'react'
import logo from "./assets/instagram_logo.png";

function Sidebar() {
  return (
    <div className='sidebar  position-fixed m-3'>
      <div className="d-flex flex-column gap-3">
        <img className='logo-text mb-4' src={logo} alt="instagram logo" />
          <div><i className="bi bi-house-door-fill"></i> Home</div>
          <div><i className="bi bi-search"></i> Search</div>
          <div><i className="bi bi-compass"></i> Explore</div>
          <div><i className="bi bi-camera-reels-fill"></i> Reels</div>
          <div><i className="bi bi-chat-dots"></i> Messages</div>
          <div><i className="bi bi-heart"></i> Notifications</div>
          <div><i className="bi bi-plus-square"></i> Create</div>
          <div><i className="bi bi-person-circle"></i> Profile</div>
     
      </div>
<div className=" position-fixed bottom-0 d-flex flex-column gap-3 mb-3">
        <div><i className="bi bi-threads"></i> Threads</div>
        <div><i className="bi bi-list"></i> More</div>
   
    </div>


    </div>
  )
}

export default Sidebar
