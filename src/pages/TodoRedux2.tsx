import { useDispatch, useSelector } from "react-redux"
import { store, type AppDispatch, type RootState } from "../store/store"
import { useState, type FormEvent } from "react"
import { Button } from "../components/ui/button"
import { addData, deleteData, editData } from "../reducers/todo2"

const TodoRedux2 = () => {
    const data = useSelector((store: RootState) => store.todo.data)
    const dispatch = useDispatch<AppDispatch>()

    const [name, setName] = useState('')
    const [editId, setEditId] = useState<number | null>(null)

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!name.trim()) return

        if (editId === null) {
            dispatch(addData({
                id: Date.now(),
                name: name.trim()
            }))
        } else {
            dispatch(editData({
                id: editId,
                name: name.trim()
            }))
        }

        setName('')
        setEditId(null)
    }

  return (
    <>
        <form onSubmit={handleSubmit}>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={editId!==null?'edit name':'add name'}
                />

                <Button type="submit">
                    {editId === null ? 'Add' : 'Save'}
                </Button>
            </form>

            {data.map(el => (
                <div key={el.id}>
                    <h3>{el.name}</h3>

                    <Button onClick={() => {
                        setName(el.name)
                        setEditId(el.id)
                    }}>
                        Edit
                    </Button>

                    <Button onClick={() => dispatch(deleteData(el.id))}>
                        Delete
                    </Button>
                </div>
            ))}
    </>
  )
}

export default TodoRedux2