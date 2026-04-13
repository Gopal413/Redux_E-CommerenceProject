import { configureStore } from "@reduxjs/toolkit";
import productReducer from './CounterSlice'
import Product from "../Components/Product";

const store = configureStore({
    reducer :{
       // counter : counterslice,
        products :productReducer
    },
});

export default store;