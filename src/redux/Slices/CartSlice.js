import { createSlice } from "@reduxjs/toolkit";
const savedCartItems=JSON.parse(localStorage.getItem("cartItems")) || []
const savedTotalQty=JSON.parse(localStorage.getItem("totalQuantity")) || 0
const CartSlice=createSlice({
    name:'cartData',
    initialState:{
        cartItems:savedCartItems,
        totalQuantity:savedTotalQty
    },
    reducers:{
        addToCart:(state,action)=>{
            const product=state.cartItems.find((item)=> item.id===action.payload.id)
            if(product){
                product.quantity++
                product.totalQuantity++
            }
            else{
                state.cartItems.push({...action.payload,quantity:1})
                state.totalQuantity++
            }
            localStorage.setItem("cartItems",JSON.stringify(state.cartItems))
            localStorage.setItem("totalQuantity",JSON.stringify(state.totalQuantity))
        },
        increaseQty:(state,action)=>{
            const product=state.cartItems.find((item)=>item.id===action.payload.id)
            product.quantity++
            state.totalQuantity++
            localStorage.setItem("cartItems",JSON.stringify(state.cartItems))
            localStorage.setItem("totalQuantity",JSON.stringify(state.totalQuantity))
        },
        decreaseQty:(state,action)=>{
            const product=state.cartItems.find((item)=>item.id===action.payload.id)
            if(product){
                if(product.quantity>1){
                    product.quantity--;
                    state.totalQuantity--;
                }else{
                    state.cartItems=state.cartItems.filter((item)=>item.id !== action.payload.id)
                    state.totalQuantity--;
                }
            }
            if(state.totalQuantity<0) state.totalQuantity=0;
            localStorage.setItem("caerItems",JSON.stringify(state.cartItems))
            localStorage.setItem("totalQuantity",JSON.stringify(state.totalQuantity))
        }
    }
})
export const {addToCart,increaseQty,decreaseQty}=CartSlice.actions;
export default CartSlice.reducer;