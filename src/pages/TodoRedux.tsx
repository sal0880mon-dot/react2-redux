import { useState, type FormEvent } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../store/store'
import { addData, deleteData, editData } from '../reducers/todo'
import { Button } from '../components/ui/button'

const TodoRedux = () => {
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
        <div>
            <h1>Todo CRUD</h1>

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
        </div>
    )
}

export default TodoRedux