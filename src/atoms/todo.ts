import { atom } from "jotai";

export const dataAtom=atom([{id:1,status:true,adress:'akjfl'}])

export const deleteDataAtom=atom(null,(get,set,id)=>{
    set(dataAtom,get(dataAtom).filter(el=>el.id!==id))
})

export const addDataAtom=atom(null,(get,set,newData)=>{
    set(dataAtom,[...get(dataAtom),newData])
})
    
export const editDataAtom = atom(null, (get, set, id, updateData) => {
    set(dataAtom, get(dataAtom).map(el => {
        return el.id === id ? { ...el, ...updateData } : el
    }))
})