import React, { useEffect } from 'react'
import axios from "axios"
import { useState } from 'react'
const App = () => {

  const [Data, setData] = useState([])
  const [Page, setPage] = useState(1)

  const getdata =async ()=>{
    const data =await axios.get("https://picsum.photos/v2/list",{
      params:{
        page:Page,
        limit:10
      }
    })
    setData(data.data)
    console.log(data)
  }
  useEffect(()=>{
    getdata()
  },[Page])
  return (
    <div className='  bg-black text-white p-5'>
      <button onClick={getdata} className='bg-amber-500 hover:cursor-pointer active:scale-95 transition text-black font-bold text-3xl px-3 rounded-md'>Get Data</button>

    <div className='flex flex-wrap gap-2 mt-5'>
      {Data.map((item,idx)=> (
        <div key={idx} className="card h-70 w-60 p-5 bg-zinc-600 rounded-md flex flex-col items-center">
          <img className='h-40 w-50 object-cover' src={item.download_url} alt="" />
          <h1 className='mt-5 font-bold text-3xl'>{item.author}</h1>
      </div>
      ))}
    </div>
      <div className="flex gap-5">
        <button onClick={()=> setPage(Page-1)}
        className='bg-amber-500 mt-5 hover:cursor-pointer active:scale-95 transition text-black font-bold text-3xl px-3 rounded-md'>Previous</button>
        <button onClick={()=> setPage(Page+1)}
        className='bg-amber-500 mt-5 hover:cursor-pointer active:scale-95 transition text-black font-bold text-3xl px-3 rounded-md'>Next</button>

      </div>
    </div>
    
  )
}

export default App