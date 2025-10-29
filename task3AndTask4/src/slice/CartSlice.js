import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  totalAmount: 0,
  totalItems: 0,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        setTotalAmount:(state, value)=>{
            state.totalAmount = value.payload;
        },
        setTotalItems : (state,value)=>{
            state.totalItems = value.payload;
        }
    }
})

export const {setTotalAmount , setTotalItems} = cartSlice.actions;
export default cartSlice.reducer;