import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const UserLogin = () => {
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  const [userData, setUserData] = useState({})


  const submitHandler = (e) =>{
    e.preventDefault()
    setUserData({email:email, password: password})
    setemail("")
    setpassword("")
  }
  return (
    <div className='p-7 h-screen flex flex-col justify-between'>
      <div>
        <img className='w-16  mb-6' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" alt="" />
      <form onSubmit={(e) =>{submitHandler(e)}}>
        <h3 className='text-lg font-medium mb-2'>What's your email</h3>
        <input value={email} onChange={(e)=>{setemail(e.target.value)}} className='bg-[#eeeeee] rounded mb-7 px-4 py-2 border w-full text-lg placeholder:text-base' type="email" required placeholder='email@example.com' />
        <h3 className='text-lg font-medium mb-2'>Enter Password</h3>
        <input value={password} onChange={(e)=>{setpassword(e.target.value)}} className='bg-[#eeeeee] rounded mb-7 px-4 py-2 border w-full text-lg placeholder:text-base' type="password" required placeholder='password' />
        <button className='bg-black text-white rounded w-full p-3 font-semibold'>Login</button>

        <p className='text-center mt-4'> New here? <Link to='/signup' className="text-blue-600 ">Create new Account</Link></p>

      </form>
      </div>
      <div>
        <Link to="/captain-login" className='bg-[#10b461] flex items-center justify-center mt-4 text-white rounded w-full p-3 font-semibold'>Sign in as Captain</Link>
      </div>
    </div>
  )
}

export default UserLogin
