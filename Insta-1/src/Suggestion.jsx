import React, { useEffect, useState } from 'react'

function Suggestion() {

  const [profile,setProfile]=useState(null)
  const [suggestion,setSuggestion]=useState([])

  const [following,setFollowing]=useState(false);

  const handleClick = (e, id) => {
  e.preventDefault();
  setFollowing((prev) => ({
    ...prev,
    [id]: !prev[id]
  }));
};

  useEffect(()=>{
    fetch('http://localhost:3000/Profile')
    .then(data=>data.json())
    .then(data=>setProfile(data))
    .catch((err)=>console.log(err))

    fetch('http://localhost:3000/Suggestion')
    .then(data=>data.json())
    .then(data=>setSuggestion(data))
    .catch((err)=>console.log(err))

  },[])



  return (
    <div>
      <div className='suggest w-75'>
        {profile ?
        <div className="d-flex mt-1">
          <img className="dp3 rounded-circle" src={profile.profilepic} alt="Image"/>
          <h5 className="user1 Menu mt-2">{profile.username}</h5>
          <small className='text-primary Menu switchseeall '>Switch</small>
        </div>
        :
        <div>
          Loading... 
        </div>}

        <div className='d-flex mt-3 '>
          <p className="Menu you ">Suggested for you</p>
          <p  className='switchseeall1'>See All</p>
        </div>

        {suggestion.length>0?
        (
        <div>
            {suggestion.map((suggestion)=>
            (
                <div className="my-2" key={suggestion.id}>
                    <div className="d-flex">
                        <img className="dp3 rounded-circle" src={suggestion.profilepic} alt="Image"/>
                        <h2 className="user1 Menu mt-2">{suggestion.username}</h2>
                       <small className="ms-auto Menu follow">
                         <a
                            className={following[suggestion.id] ? "follow1 text-secondary" : "follow1 text-primary"}
                            href="#"
                            onClick={(e) => handleClick(e, suggestion.id)}
                          >
                        {following[suggestion.id] ? "Following" : "Follow"}
                        </a>
                       </small>
                    </div >
                    
                </div>
            ))}
        </div>) :
        <div>
            Loading...
        </div>}

          <div className="mt-3 linkk">
            <a className="hreff" href="">About . </a>
            <a className="hreff" href="">Help . </a>
            <a className="hreff" href="">Press . </a>
            <a className="hreff" href="">API . </a>
            <a className="hreff" href="">Jobs . </a>
            <a className="hreff" href="">Privacy . </a>
            <a className="hreff" href="">Terms .</a>      
          </div>  
          <div className="linkk">
            <a className="hreff" href="">Location . </a>
            <a className="hreff" href="">Language . </a>
            <a className="hreff" href="">Meta . </a>
          </div>
          <div>
            <p className="hreff1">© 2025 INSTAGRAM FROM META</p>
          </div>
      </div>
    </div>
  )
}

export default Suggestion