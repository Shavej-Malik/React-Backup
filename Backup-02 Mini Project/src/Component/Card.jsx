import React from 'react'

const Card = ({ postData, like, dislike}) => {
    // console.log(postData)
    
    return (
        <div className='flex gap-5'>
            {postData.map((item) => (
                <div key={item.id} className='card w-60 h-70 flex flex-col items-center gap-3 p-5 bg-emerald-500 rounded-xl'>
                    <img className='h-20 w-20 object-cover rounded-full' src={item.img} alt="" />
                    <h1 className='text-white font-bold text-2xl'>{item.name}</h1>
                    <p className='text-white font-medium '>{item.desc}</p>
                    <p className='font-bold text-white-400 text-xl'>Like : {item.likeCount}</p>
                    <div className='flex gap-3'>
                        <button onClick={() => like(item.id)}
                            className='bg-cyan-400 px-5 font-bold cursor-pointer hover:scale-105 rounded border-2 border-amber-50 active:scale-95 transition'>Like</button>
                        <button onClick={() => dislike(item.id)}
                            className='bg-red-400 px-5 font-bold cursor-pointer hover:scale-105 rounded border-2 border-amber-50 active:scale-95 transition'>Dislike</button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Card