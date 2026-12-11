import { atom } from "jotai";

export const dataAtom=atom([{id:1,name:'Salmon'}])

export const deleteDataAtom=atom(null,(get,set,id)=>{
    set(dataAtom,get(dataAtom).filter(el=>el.id!==id))
})

export const addDataAtom=atom(null,(get,set,name:string)=>{
    set(dataAtom,[...get(dataAtom),{id:Date.now(),name}])
})

export const editDataAtom=atom(null,(get,set,id:number,name:string)=>{
    set(dataAtom,get(dataAtom).map(el=>{
        return el.id===id?{...el,name}:el
    }))
})