import { configureStore } from "@reduxjs/toolkit";
import loremSlice from './loremSlice';

export const store = configureStore({
    reducer:{
        lorem : loremSlice
    }
})