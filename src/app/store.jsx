//store
import { configureStore } from '@reduxjs/toolkit'
import cartSliceReducer from '../features/cartSlice';
const store = configureStore({
 reducer:{
    cart:cartSliceReducer,

 }
});


export default store;