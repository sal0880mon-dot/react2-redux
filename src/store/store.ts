import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../reducers/counter'
import todoReducer from '../reducers/todo'
import asyncTodoReducer from '../reducers/asyncTodo'
import syncTodoListReducer  from '../reducers/todoWithReduxToolkit'

export const store = configureStore({
    reducer: {
        count: counterReducer,
        todo: todoReducer,
        asyncTodo: asyncTodoReducer,
        syncTodoList:syncTodoListReducer
    }
    
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store