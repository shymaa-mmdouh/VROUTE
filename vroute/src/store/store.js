import { configureStore } from "@reduxjs/toolkit";
import getQuote from "../store/getQuote"


export const store = configureStore({
    reducer :{
     getQuoteReducer : getQuote
    }
    
})