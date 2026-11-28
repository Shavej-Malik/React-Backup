import React from 'react'
import { Link, useNavigate } from 'react-router'
const Navbar = () => {

    const navigate = useNavigate()

  return (
    <div className='w-full p-5 flex'>
        <div className='w-full bg-amber-400 text-3xl font-semibold flex gap-10 items-center justify-center'>
            <Link to={"/"}>Home</Link>
            <Link to={"/about"}>About</Link>
            <Link to={"/contact"}>Contact</Link>
            <Link to={"/service"}>Service</Link>
            <button onClick={()=> navigate("/auth")} className='bg-amber-950 rounded-2xl px-5 py-2 text-white'>LogIn</button>
        </div>
    </div>
  )
}

export default Navbar