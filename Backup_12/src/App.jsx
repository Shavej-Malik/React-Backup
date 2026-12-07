import React from 'react'
import { useContext } from 'react'
import { userDataContext } from './Context/UserContext'

const App = () => {

  const data = useContext(userDataContext) //we are using Data here 
  console.log(data)
  return (
    <div>
      <h1>{data}</h1>
    </div>
  )
}

export default App