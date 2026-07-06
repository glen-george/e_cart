// const { configureStore } = require("@reduxjs/toolkit");


import { configureStore } from "@reduxjs/toolkit";
import productSlice from "../redux/slice/productSlice"
import wishlistSlice from "../redux/slice/wishlistSlice"
import CartSlice from "../redux/slice/CartSlice"

const cartStore = configureStore({
    reducer:{
        productsReducer:productSlice,
        CartReducer:CartSlice,
        wishlistReducer:wishlistSlice,


    }
})
export default cartStore