import { configureStore } from "@reduxjs/toolkit";
import useReducer from "./slices/userSlice" 
import feedReducer from "./slices/feedSlice"

const appStore = configureStore({
    reducer:{
        user:useReducer,
        feed:feedReducer
    }
})

export default appStore