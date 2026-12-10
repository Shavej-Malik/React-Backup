import React, { useEffect, useState } from 'react'
import { Gamepad, Search, User } from 'lucide-react';
import { NavLink, useSearchParams } from 'react-router';
const Navbar = () => {

    const [value, setValue] = useState('')
    const [searchParams, setSearchParams] = useSearchParams()
    useEffect(()=>{
        const timer = setTimeout(()=>{
            setSearchParams(prev=>{
            const params = new URLSearchParams(prev)
            if(params){
                params.set('search',value)
            }
            else{
                params.delete('search')
            }
            params.get('page',1)
            return params
        })
        },1000)
        return clearTimeout('timer')
    },[value])

    return (
        <div className='w-full p-5 border-b-2 border-zinc-500 pb-2 flex items-center justify-between font-semibold'>
            <div className='flex items-center gap-2'>
                <Gamepad size={20} />
                <h1>Games List</h1>
            </div>
            <div className='flex items-center gap-5 font-bold'>
                <NavLink to={"/"}>Home</NavLink>
                <NavLink to={"/games"}>Games</NavLink>
                <NavLink to={"/favourite"}>Favourite</NavLink>
            </div>
            <div className='flex items-center gap-10'>
                <div className='w-50 flex items-center gap-3 mr-5 px-5 py-1 rounded-md'>
                    <input value={value}
                    onChange={(e)=> setValue(e.target.value)}
                    type="text" placeholder='Search games'
                    className='px-2'
                    />
                    {/* <Search size={20} /> */}
                    {/* <h3 className='text-sm'>Search......</h3> */}
                </div>
                <User size={20} />
            </div>
        </div>
    )
}

export default Navbar