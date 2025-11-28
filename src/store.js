import{configureStore} from "@reduxjs/toolkit";
import ProductsReader from './redux/Slices/ProductSlice';
import cartReducer from "./redux/Slices/CartSlice";
const store=configureStore({
    reducer:{
        productsData:ProductsReader,
        cartData:cartReducer,
    },
});
export default store;