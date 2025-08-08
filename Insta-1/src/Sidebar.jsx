import React from 'react'

import home from "src/assets/home.png"
import {useNavigate} from 'react-router-dom'

function Sidebar() {

  const navigate=useNavigate();

  return (

    <div className="m-3">
        <div className="position-fixed top-0 d-flex flex-column gap-4 ">
            <img className="textlogo " src="src/assets/Instatext3.png" alt=""/>

            <div className="Menu bar"><img className="homelogo" src={home}/>Home</div>
            <div className="Menu bar"><img className="homelogo" src="src/assets/search1.png"/>Search</div>
            <div className="Menu bar"><img className="homelogo" src="src/assets/Explore.jpg"/>Explore</div>
            <div className="Menu bar"><img className="homelogo" src="src/assets/Reels2.png"/>Reels</div>
            <div className="Menu bar"><img className="homelogo" src="src/assets/Msg.webp"/>Messages</div>
            <div className="Menu bar"><img className="homelogo" src="src/assets/like3.png"/>Notification</div>
            <div className="Menu bar"><img className="homelogo" src="src/assets/Create.webp"/>Create</div>
            <div className="Menu bar" onClick={()=>{navigate('/profile')}}><img className="homelogo1 me-2" src="src/assets/profile2.png"/>Profile</div>
            
        </div>

        <div className="position-fixed bottom-0 d-flex flex-column gap-4 mb-4 ">
            <div className="Menu bar"><img className="homelogo" src="src/assets/thread2.png"/>Threads</div>
            <div className="Menu bar"><img className="homelogo" src="src/assets/more2.png"/>More</div>
        </div>
     
        <div className="position-fixed d-flex vertical">
          <div className="vr"></div>
        </div>
    </div>

  )
}

export default Sidebar