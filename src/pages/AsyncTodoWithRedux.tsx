import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getData, addData, editData, deleteData } from "../reducers/asyncTodo"
import type { RootState, AppDispatch } from "../store/store"

const AsyncTodoWithRedux = () => {
  const data = useSelector((store: RootState) => store.asyncTodo.data)
  const dispatch = useDispatch<AppDispatch>()

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [editId, setEditId] = useState<number | null>(null)

  useEffect(() => {
    dispatch(getData())
  }, [dispatch])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const user = { name, description }

    if (editId === null) {
      dispatch(addData(user))
    } else {
      dispatch(editData({ id: editId, ...user }))
      setEditId(null)
    }

    setName("")
    setDescription("")
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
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
              setDescription(el.description)
            }}>
              Edit
            </button>
          </div>
        ))}
    </div>
  )
}

export default AsyncTodoWithRedux