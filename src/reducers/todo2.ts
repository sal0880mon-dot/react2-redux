import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

type User={
    id:number
    name:string
}

type TodoState={
    data:User[]
}

const initialState:TodoState={
    data:[
        { id: 1, name: 'Salmon' },
        { id: 9, name: 'Alex' },
        { id: 2, name: 'John' },
        { id: 3, name: 'Sam' }
    ]
}

const todoSlice=createSlice({
    name:'todo2',
    initialState,

    reducers:{
        deleteData:(state,{payload})=>{
            state.data=state.data.filter(el=>el.id!==payload)
        },
        editData: (state, action: PayloadAction<User>) => {
            state.data = state.data.map(el =>
                el.id === action.payload.id ? action.payload : el
            )
        },

        addData: (state, action: PayloadAction<User>) => {
            state.data.push(action.payload)
        }
    }
})

export const {deleteData, editData, addData }=todoSlice.actions

export default todoSlice.reducer