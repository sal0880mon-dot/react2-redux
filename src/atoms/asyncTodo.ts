import axios from 'axios';
import { atom } from 'jotai';
import { atomWithRefresh } from 'jotai/utils'

const todosApi='https://to-dos-api.softclub.tj/api/todos'
const usersApi='https://to-dos-api.softclub.tj/api/users'

export const dataAtom=atom([])

export const getDataAtom=atomWithRefresh(async()=>{
    try {
        const {data}=await axios.get(todosApi)
        return data
    } catch (error) {
        console.error(error);
    }
})

export const getUserAtom=atomWithRefresh(async()=>{
    try {
        const {data}=await axios.get(usersApi)
        return data
    } catch (error) {
        console.error(error);
    }
})

export const deleteDataAtom=atom(null,async(get,set,id)=>{
    try {
        await axios.delete(`${todosApi}/${id}`)
    } catch (error) {
        console.error(error);
    }
})

export const addDataAtom=atom(null,async(get,set,todos:FormData)=>{
    try {
        await axios.post(todosApi,todos)
    } catch (error) {
        console.error(error);
    }
})

export const editDataAtom=atom(null,async(get,set,{id,todos})=>{
    try {
        await axios.put(`${todosApi}/${id}`,todos)
    } catch (error) {
        console.error(error);
    }
})