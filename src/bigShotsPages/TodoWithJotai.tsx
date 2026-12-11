import { useAtom, useAtomValue, useSetAtom } from "jotai"
import { addDataAtom, dataAtom, deleteDataAtom, editDataAtom } from "../atoms/todo"
import { Button } from "../components/ui/button"
import  { useState } from "react"

const TodoWithJotai = () => {
    const data = useAtomValue(dataAtom)
    const deleteData = useSetAtom(deleteDataAtom)
    const addData = useSetAtom(addDataAtom)
    const editData = useSetAtom(editDataAtom)

    const [name, setName] = useState('')
    const [editId, setEditId] = useState(null)

    const handleSubmit = (event) => {
        event.preventDefault()
        if (editId!==null) {
            editData(editId,name)
            setEditId(null)
        }
        else{
            addData(name)
        }
        setName('')
    }
    return (
        <div>
            <h1>TodoWithJotai</h1>

            <form action="" onSubmit={handleSubmit}>
                <input type="text" onChange={e => setName(e.target.value)} placeholder="name" value={name} />
                <Button type="submit">save</Button>
            </form>
            {
                data.map(el => {
                    return <div key={el.id}>
                        <h1>{el.name}</h1>
                        <Button onClick={() => deleteData(el.id)}>delete</Button>
                        <Button onClick={() => {setName(el.name), setEditId(el.id)}}>edit</Button>
                    </div>
                })
            }
        </div>
    )
}

export default TodoWithJotai