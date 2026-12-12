import { create } from 'zustand'

const datas=[
    {id:1,sourname:'Azimov',age:15}
]

// interface ITodoStore{
//     id:number
//     name:string
// }

export const todoList=create((set)=>({
    data:datas,
    useDelete:(id)=>set((state)=>({data:state.data.filter(el=>el.id!==id)})),
    useAdd:(newData)=>set((state)=>({data:[...state.data,newData]})),
    useEdit:(id,updateData)=>set((state)=>({data:state.data.map(el=>el.id===id?updateData:el)}))
}))