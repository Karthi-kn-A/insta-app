import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Profile() {
    let followers=427;
    let following=342;

    const [profile,setprofile]=useState(null);

    useEffect(()=>{
        axios.get('http://localhost:3000/Profile')
        .then((data)=>{setprofile(data.data);console.log(data)})
    },[])

    function HandleOnchange(e)
    {
        setprofile(prev=>({
            ...prev,
            [e.target.name]:e.target.value
        }))
    }

    const handleUpdate=async()=>{
        axios.put('http://localhost:3000/Profile',profile)
        .then(console.log("Updated"))
        .catch((err)=>console.log(err))
    }

  return (
    <div className='m-5' >
        {profile?

        <div className='Profilesize d-flex flex-column align-items-center '>
            <div>
                <img className="rounded-circle photo" src={profile.profilepic} alt=""></img>
                
             </div>
            
            <h5>{profile.username}</h5>
            <div className='d-flex number1 gap-5'>
                <h4 className='mx-4'>{followers}</h4>
                <h4 className='mx-4'>{following}</h4>
            </div>
            <div className='d-flex gap-5'>
                <p className='me-2'>Followers</p>
                <p>Following</p>
            </div>
            <div className='d-flex'>
                <label className='my-2 me-2'><h6>Update Username</h6></label>
                <input type="text" value={profile.username} name="username" onChange={HandleOnchange} className='form-control input '/>
            </div>
            <div className='d-flex'>
                <label className='my-4 me-2'><h6>Update ProfilePic</h6></label>
                <input type="text" value={profile.profilepic} name="profilepic" onChange={HandleOnchange} className='form-control input my-3'/>
            </div>
            <button onClick={handleUpdate} className='btn btn-primary ms-4'>Update</button>
        </div>
        :
        <div>Loading Profile </div>}
    </div>
  )
}
export default Profile