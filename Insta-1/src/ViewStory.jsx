import React, { useEffect, useState } from 'react'

import {useParams,Link,useNavigate} from 'react-router-dom'



function ViewStory() {

    const {id,tot}=useParams();

    const [story,setStory]=useState(null);

    const navigate=useNavigate();

    useEffect(()=>{
        fetch(`http://localhost:3000/Storys/${id}`)
        .then((data)=>data.json())
        .then((data)=>setStory(data))
        .catch((err)=>console.log(err))
    },[id])

    if(id>tot || id<=0)
    {
        navigate('/');
    }
    return (
        <div>
            {story? 
            
            <div className='d-flex justify-content-center align-items-center m-1'>
                <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
                  <div className="story-container mx-3">
                    <img className="storyimg" src={story.image} alt="story" />
                    <div className="story-username d-flex align-items-center">
                        <img src={story.user.profilepic} alt="profile" className="story-profilepic me-2" />
                        <span>{story.user.username}</span>
                    </div>
                </div>
                <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>
            </div>
            :
            <div>Loading</div>
            }

        </div>
  )
}

export default ViewStory