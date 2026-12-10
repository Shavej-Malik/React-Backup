import React from 'react'

const Button = () => {

    const title = ["All Titles","Trendings Now","New Releases","RPG","Actions"]

  return (
    <div className='mt-10 flex gap-5'>
        {title.map((items,idx)=>(
            <button key={idx} className='bg-zinc-800 px-5 py-1 rounded-md text-sm font-semibold tracking-wide hover:bg-zinc-400 hover:text-black hover:cursor-pointer active:scale-95 transition'>{items}</button>
        ))}
    </div>
  )
}

export default Button