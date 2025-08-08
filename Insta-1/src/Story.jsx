import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'

function Story() {

  const [stories,setStories]=useState([]);

  const navigate=useNavigate();

  let tot=0;

  useEffect(()=>{
    fetch('http://localhost:3000/Storys')
    .then((data)=>data.json())
    .then((data)=>setStories(data))
    .catch((err)=>console.log(err))
  },[])
  return (
    <div className="storys d-flex ">
      <div className="d-none">{tot=stories.length}</div>
      {stories.length>0?
      (
      stories.map((story)=>(
        <div key={story.id} className="mb-0 mx-1"onClick={()=>{navigate(`/story/${story.id}/${tot}`)}}  >
          <div className='gradient-border'>
            <img src={story.user.profilepic} className="imgdp rounded-circle d-flex" alt='dp'/>
          </div>
          <p className='text-truncate storyname'>{story.user.username}</p>
        </div>
      ))
      )
      :
      <p>Loading</p>
      }
    </div>
  )
}

export default Story