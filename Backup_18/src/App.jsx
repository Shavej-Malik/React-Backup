import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementValueByUserInput } from './Redux/Features/CounterSlice'
const App = () => {
  const data = useSelector(state=>state.count.value)
  console.log(data)

  const dispatch = useDispatch()
  const handleIncrement = ()=>{
    // console.log("Hi")
    dispatch(increment())//When click on button then dispatch send value to increment reducer(function) and we recieved that value in increment reducer as s state
  }
  const handleDecrement = ()=>{
    // console.log("Hi")
    dispatch(decrement())
  }
  const incrementByUserInput = ()=>{
    // console.log("Done")
    dispatch(incrementValueByUserInput(10))
  }
  return (
    <div className='counter'>
      <h1>Counter - {data}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={incrementByUserInput}>incrementValueByUserInput</button>
    </div>
  )
}

export default App