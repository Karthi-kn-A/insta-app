import React, { useEffect, useState } from 'react'

function Post() 
{

    const [posts,setPosts]=useState([]);
    

    useEffect(()=>{

    fetch("http://localhost:3000/Posts")
    .then((data)=>data.json())
    .then((data)=>setPosts(data))
    .catch((err)=>console.log(err))
    
    },[])


  return (
    <div className="d-flex justify-content-center ">
        {posts.length>0?
        (
        <div>
            {posts.map((posts)=>
            (
                <div className="my-3" key={posts.id}>
                    <div className="d-flex">
                        <img className="dp rounded-circle" src={posts.user.profilepic} alt="Image"/>
                        <h2 className="user Menu">{posts.user.username}</h2>
                        <h5 className='Menu time'><img className="dot" src="src/assets/dot.png"/>{posts.timestamp}</h5>
                    </div>

                    <img className="postt" src={posts.image}/>
                    <div>
                        <img
                            className="postt3 likebt" src="src/assets/like3.png"/>
                        <img className="postt2" src="src/assets/Comment3.png"/>
                        <img className="postt1"src="src/assets/instashare1.png"/>
                        <img className="postt1 saved" src="src/assets/instasave1.png"/>
                    </div>
                    <div className='Menu mb-1'><b>{posts.Like} likes</b> </div>
                    <p className='Menu'><b>{posts.user.username}</b> {posts.caption}</p>
                    
                </div>

                
            ))}
        </div>) :
        <div>
            Loading...
        </div>}
    </div>
  )
}

export default Post