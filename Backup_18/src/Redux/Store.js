import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './Features/CounterSlice'
export const Store = configureStore({
    reducer:{//reducer is a function
        count:counterReducer
    } 
})