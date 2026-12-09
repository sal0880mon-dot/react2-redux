import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"
import { useEffect, useState } from "react"
import { addData, deleteData, editData, getData } from "../reducers/asyncTodoUsers"

const AsyncTodoUserWithRedux = () => {
    const data = useSelector((store: RootState) => store.asyncTodo.data)
    const dispatch = useDispatch<AppDispatch>()

    const [name, setName] = useState("")
    const [age, setAge] = useState("")
    const [editId, setEditId] = useState<number | null>(null)

    useEffect(() => {
        dispatch(getData())
    }, [dispatch])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        const user = { name, age }

        if (editId === null) {
            dispatch(addData(user))
        } else {
            dispatch(editData({ id: editId, ...user }))
            setEditId(null)
        }

        setName("")
        setAge("")
    }
    return (
        <>
            <form onSubmit={handleSubmit}>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                />
                <input
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Age"
                />
                <button type="submit">
                    {editId === null ? "save" : "update"}
                </button>
            </form>

            {
                data.map((el) => (
                    <div key={el.id}>
                        <h1>{el.name}</h1>
                        <p>{el.description}</p>
                        <button onClick={() => dispatch(deleteData(el.id))}>
                            Delete
                        </button>
                        <button onClick={() => {
                            setEditId(el.id)
                            setName(el.name)
                            setAge(el.age)
                        }}>
                            Edit
                        </button>
                    </div>
                ))}
        </>
    )
}

export default AsyncTodoUserWithRedux