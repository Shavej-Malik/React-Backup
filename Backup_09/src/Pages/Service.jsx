import React from 'react'
import { Link, Outlet } from 'react-router'

const Service = () => {
  return (
    <>
        <div className='h-150 text-3xl flex items-center justify-center gap-10'>
            <Link to={"/service/mobile"} className='underline'>Mobile</Link>
            <Link to={"/service/laptop"} className='underline'>laptop</Link>
        </div>
        <Outlet/>
    </>
  )
}

export default Service