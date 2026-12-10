import React from 'react'
import { Star } from 'lucide-react'
import { useNavigate } from 'react-router'
const Card = ({items}) => {
    // console.log(items)

    const navigate = useNavigate()
    return (
        <div className='w-70 bg-zinc-600 mt-5 rounded-md '>
            <div>
                <img src={items.background_image} alt="" />
            </div>
            <div className=' flex items-center justify-between p-2'>
                <h1 className='font-bold text-xl'>{items.name}</h1>
                <div className='flex items-center gap-2'>
                    <Star size={15} color='orange' />
                    <h5>{items.rating}</h5>
                </div>
            </div>
            <div className='p-2'>
                <p className='font-semibold opacity-60 leading-5'>{items.slug}</p>
            </div>
            <div className='p-2 w-full '>
                <button onClick={()=>{
                   navigate(`/GamesDetails/${items.id}`)
                }} className='bg-white text-black w-full hover:cursor-pointer active:scale-95 transition text-xl font-semibold mb-1 py-1 rounded'>View Details</button>
            </div>
        </div>
    )
}

export default Card