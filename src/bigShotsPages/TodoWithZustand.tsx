import { useState } from "react"
import { Button } from "../components/ui/button"
import { todoList } from "../store/zus-store-todo"

const TodoWithZustand = () => {
  const data = todoList((state) => state.data)
  const deleteData = todoList((state) => state.useDelete)
  const addData = todoList((state) => state.useAdd)
  const editData = todoList((state) => state.useEdit)

  const [name, setName] = useState('')
  const [editId, setEditId] = useState<number | null>(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (editId !== null) {
      editData(editId,{
        id: editId,
        name: name
      })
      setEditId(null)
    }
    else {
      addData({
        id: Date.now(),
        name: name
      })
    }
    setName('')
  }
  return (
    <div>
      <h1>Todo List With Zustand</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="name" value={name} onChange={e => setName(e.target.value)} />
        <Button type="submit">submit</Button>
      </form>
      {
        data.map(el => {
          return <div key={el.id}>
            <h1>{el.name}</h1>
            <Button onClick={() => deleteData(el.id)}>delete</Button>
            <Button onClick={() => {setName(el.name),setEditId(el.id)}}>edit</Button>
          </div>
        })
      }
    </div>
  )
}

export default TodoWithZustand