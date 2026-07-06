import {  createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// asynchronous action -should be dispatched in Home Component
export const getAllProducts = createAsyncThunk("Products/getAllProducts",async ()=>{
  const result = await axios.get("https://dummyjson.com/products")
  // console.log(result.data.products);
  sessionStorage.setItem("allProducts", JSON.stringify(result.data.products))
  return result.data.products
  
})

const productSlice = createSlice({
  name:"Products",
  initialState:{
    allProducts:[], 
     filterProducts:[],
    loading:true,
    error:"",

  },


  reducers:{
    // resolve only synchronous action
    // search product from header


    searchProduct :(state,action)=>{
   state.allProducts =   state.filterProducts?.filter((pro)=>pro?.title.toLowerCase().includes(action.payload.toLowerCase()));
    }

  },






  // it resolves asynchronou actions, add reducers for additional action type here and handle loading state as needed
extraReducers:(builder)=>{
  builder.addCase(getAllProducts.fulfilled,(state,action)=>{
    state.allProducts = action.payload
    state.filterProducts = action.payload
    state.loading = false
    state.error = ""

  }),
   builder.addCase(getAllProducts.pending,(state,action)=>{
    state.allProducts = []
     state.filterProducts = []
    state.loading = true
    state.error = ""

  }),
  builder.addCase(getAllProducts.rejected,(state,action)=>{
    state.allProducts = []
     state.filterProducts = []
    state.loading = false
    state.error = ("API call failed")

  })
  

}







})
export const { searchProduct } = productSlice.actions;
export default productSlice.reducer
