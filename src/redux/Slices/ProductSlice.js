import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts=createAsyncThunk('products/fetchProducts',
    async()=>{
    const response=await fetch('https://fakestoreapi.com/products');
    return response.json();
});
const ProductSlice =createSlice({
    name:'productsData',
    initialState:{
        products:null,
        isLoading:false,
        error:false,
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.rejected,(state,action)=>{
            state.error = true;
        }),
        builder.addCase(fetchProducts.pending,(state,action)=>{
            state.isLoading = true;
        })
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.products = action.payload;
            state.isLoading=false;
            state.error=false;
        })
    }
})
export default ProductSlice.reducer;