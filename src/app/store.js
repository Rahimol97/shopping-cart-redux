import { configureStore } from "@reduxjs/toolkit";
import productReducer from '../features/ShopCart/prodSlice'
export const store = configureStore({
reducer:{
    products:productReducer,
}
})