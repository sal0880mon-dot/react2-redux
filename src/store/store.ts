import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../reducers/counter'
import todoReducer from '../reducers/todo'
import asyncTodoReducer from '../reducers/asyncTodo'
import asyncTodoUsersSlice  from '../reducers/asyncTodoUsers'

export const store = configureStore({
    reducer: {
        count: counterReducer,
        todo: todoReducer,
        todo2: todoReducer,
        asyncTodo: asyncTodoReducer,
        asyncTodoUsers: asyncTodoUsersSlice
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store