import React from 'react'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Service from './Pages/Service'
import { Link, Route, Routes } from 'react-router'
import Mobile from './Pages/Mobile'
import Laptop from './Pages/Laptop'
import Course from './Pages/Course'
import CourseDetailes from './Pages/CourseDetailes'

const App = () => {
  return (
    <div className='h-screen w-full bg-black text-white'>

    <div className='bg-amber-400 flex justify-center gap-15 text-3xl p-5 text-black font-bold'>
      <Link to={"/"}>Home</Link>
      <Link to={"/about"}>About</Link>
      <Link to={"/contact"}>Contact</Link>
      <Link to={"service"}>Service</Link>
      <Link to={"/course"}>Course</Link>
    </div>

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/service' element={<Service/>}>
          <Route path='mobile' element={<Mobile/>} />
          <Route path='laptop' element={<Laptop/>} />
        </Route>
        {/* <Route path='/service/mobile' element={<Mobile/>} />
        <Route path='/service/laptop' element={<Laptop/>} /> */}
        <Route path='*' element={<h1 className='text-5xl text-red-700 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>404 | Page Not Found😒</h1>} />
        <Route path='/course' element={<Course/>} />
        <Route path='/course/:id' element={<CourseDetailes/>} /> //This is Dynamic Routing
      </Routes>
    </div>
  )
}

export default App