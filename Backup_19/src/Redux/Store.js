import { configureStore } from '@reduxjs/toolkit'
import userReducer from './Slice/userSlice'
export const Store = configureStore({
    reducer:{
        user:userReducer
    }
})