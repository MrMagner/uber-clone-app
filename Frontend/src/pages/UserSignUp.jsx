import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const UserLogin = () => {
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const [firstName, setfirstName] = useState("")
  const [lastName, setlastName] = useState("")
  const [userData, setuserData] = useState({})


  const submitHandler = (e) =>{
    e.preventDefault()
    setuserData({fullName:{
      firstName:firstName,
      lastName:lastName
    },email:email, password:password})
    setemail("")
    setfirstName("")
    setlastName("")
    setpassword("")
  }
  
  return (
    <div className='p-7 h-screen flex flex-col justify-between'>
      <div>
        <img className='w-16  mb-6' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" alt="" />

      <form onSubmit={(e) =>{submitHandler(e)}}>
        <h3 className='text-lg font-medium mb-2'>What's your name</h3>
        <div className='flex gap-4 mb-5'>
        <input value={firstName} onChange={(e) =>{setfirstName(e.target.value)}} className='bg-[#eeeeee] w-1/2 rounded px-4 py-2 text-base placeholder:text-base' type="text" required placeholder='First Name' />
        
        <input value={lastName} onChange={(e) =>{setlastName(e.target.value)}} className='bg-[#eeeeee] w-1/2 rounded px-4 py-2 text-base placeholder:text-base' type="text" required placeholder='Last Name' />
        </div>
    
        <h3 className='text-lg font-medium mb-2'>What's your email</h3>
        <input value={email} onChange={(e)=>{setemail(e.target.value)}} className='bg-[#eeeeee] rounded mb-5 px-4 py-2 w-full text-base placeholder:text-base' type="email" required placeholder='email@example.com' />
        <h3 className='text-lg font-medium mb-2'>Enter Password</h3>
        <input value={password} onChange={(e)=>{setpassword(e.target.value)}} className='bg-[#eeeeee] rounded mb-5 px-4 py-2 w-full text-base placeholder:text-base' type="password" required placeholder='password' />
        <button className='bg-black text-white rounded w-full p-3 font-semibold'>Signup</button>

        <p className='text-center mt-4'> Already had a Account? <Link to='/login' className="text-blue-600 ">Login Here</Link></p>

      </form>
      </div>
      <div>
        <p className='text-[8px]'>This site is protected by reCAPTCHA and the <span className='underline'>Google Privacy Policy</span> and <span className='underline'>Terms of Services apply</span>.</p>
      </div>
    </div>
  )
}

export default UserLogin
