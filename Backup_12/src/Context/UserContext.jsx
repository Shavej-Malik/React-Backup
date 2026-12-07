import React from 'react'
import { createContext } from 'react'
export const userDataContext = createContext()//Create Context

const UserContext = ({children}) => {
    console.log(children)
    const data = "Shavej Malik"
  return (
    // <div>{children}</div>
    <userDataContext.Provider value={data}> //Provider Supply data to all child. Value contain data who we are supplying
        {children}
    </userDataContext.Provider>
  )
}

export default UserContext