import { useDispatch, useSelector } from "react-redux"
import { Button } from "../components/ui/button"
import { reduxAddData, reduxDeleteData, reduxEditData } from "../reducers/todoWithReduxToolkit"
import { useState } from "react"

const TodoWithRedux = () => {
    const data = useSelector((state) => state.syncTodoList.data)
    const dispatch=useDispatch()

    const [name,setName]=useState('')
    const [editId,setEditId]=useState(null)

    const handleSubmit=(event)=>{
        event.preventDefault()

        if (editId!==null) {
            dispatch(reduxEditData({
                id:editId,
                name:name
            }))
            setEditId(null)
        } else {
            dispatch(reduxAddData({
                id:Date.now(),
                name:name
            }))
        }
        setName('')
    }
  return (
    <div>
        <h1>TodoWithRedux</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="name" value={name} onChange={e=>setName(e.target.value)}/>
            <Button type="submit">submit</Button>
        </form>
        {
            data.map(el=>{
                return <div>
                    <h1>{el.name}</h1>
                    <Button onClick={()=>dispatch(reduxDeleteData(el.id))}>delete</Button>
                    <Button onClick={()=>{setEditId(el.id),setName(el.name)}}>edit</Button>
                </div>
            })
        }
    </div>
  )
}

export default TodoWithRedux