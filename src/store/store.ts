import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../reducers/counter'
import todoReducer from '../reducers/todo'

export const store = configureStore({
    reducer: {
        count: counterReducer,
        todo:todoReducer,
        todo2:todoReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store