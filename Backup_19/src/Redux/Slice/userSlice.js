import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
export const fetchData = createAsyncThunk('/fetch/grtuser', async ()=>{
    const responce = await axios.get('https://fakestoreapi.com/products')
    return responce.data;
})

const userSlice = createSlice({
    name:'user',
    initialState:{
        loading:false,
        error:false,
        data:null
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchData.fulfilled, (state,action)=>{
            state.loading = false,
            state.data = action.payload
        })
        builder.addCase(fetchData.rejected, (state,action)=>{
            state.loading = true,
            state.error = true,
            state.data = action.payload
        })
        builder.addCase(fetchData.pending, (state,action)=>{
            state.loading = true
            // state.data = action.payload
        })
    }
});
export default userSlice.reducer