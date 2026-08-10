import {configureStore} from '@reduxjs/toolkit'
import todoReducer from '../features/todo/todoSlice'

export const store = configureStore({
    reducer: todoReducer
})


// Redux Store: The store is the central place where Redux stores and manages the application's state/data.