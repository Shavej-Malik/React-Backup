import React, { useContext, useEffect } from 'react'
import { GamesDataContext } from '../Context/GamesContext'

const Favourite = () => {
  const {favourite} = useContext(GamesDataContext)
  useEffect(()=>{
    console.log(favourite)
  },[])
  if(favourite.length === 0){
    return <p className='text-white'>No Favourite Yet</p>
  }
  return (
    <div className='p-10 text-white'>
      {favourite.map((fav,idx)=>(
        <div key={idx} >
          <h1>Hello</h1>
        </div>
      ))}
    </div>
  )
}

export default Favourite