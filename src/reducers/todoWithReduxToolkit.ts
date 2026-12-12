import { createSlice } from "@reduxjs/toolkit"

const initialState={
    data:[
        { id: 1, name: 'Salmon',job:'developer' },
    ]
}

const todoList_Slice=createSlice({
    name:'syncTodoList',
    initialState,
    reducers:{
        reduxDeleteData:(state,{payload})=>{
            state.data=state.data.filter(el=>el.id!==payload)
        },
        reduxAddData:(state,{payload})=>{
            state.data.push(payload)
        },
        reduxEditData:(state,{payload})=>{
            state.data=state.data.map(el=>el.id===payload.id?payload:el)
        }
    }
})

export const {reduxDeleteData,reduxAddData,reduxEditData}=todoList_Slice.actions

export default todoList_Slice.reducer