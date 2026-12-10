import React, { useEffect } from 'react'
import { api } from '../Config/Api'
import Button from '../Component/Button'
import Card from '../Component/Card'
import { useLoaderData } from 'react-router'

const Home = () => {

  // const getGames =async ()=>{
  //     const data = await api.get('')
  //     console.log(data)
  // }
  // useEffect(()=>{
  //     getGames()
  // },[])

  const { data } = useLoaderData()
  // console.log(data.results)
  return (
    <div className='p-5'>
      <div>
        <h1 className='font-bold text-5xl tracking-tight'>Explore the Metaverse</h1>
        <p className='w-[50%] font-semibold text-xl opacity-50 mt-2 leading-none '>Discover your next Obsession from our meticolously curated database of the world's most legendry titles.</p>
      </div>
      <Button/>
      <div className='flex gap-5 flex-wrap'>
        {data.results.map((items) => (
          <Card key={items.id} items = {items} />
        ))}
      </div>
    </div>
  )
}

export default Home