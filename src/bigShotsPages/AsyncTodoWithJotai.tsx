import { useAtom, useSetAtom } from "jotai"
import { getDataAtom, deleteDataAtom, getUserAtom, addDataAtom, editDataAtom } from "../atoms/asyncTodo"
import { Button } from "../components/ui/button"
import { useState } from "react"

const AsyncTodoWithJotai = () => {
  const [data, refreshData] = useAtom(getDataAtom)
  const [users] = useAtom(getUserAtom)
  const addData = useSetAtom(addDataAtom)
  const editData = useSetAtom(editDataAtom)
  const deleteData = useSetAtom(deleteDataAtom)

  const [editId, setEditId] = useState(null)

  const hendleDelete = async (id) => {
    await deleteData(id)
    refreshData()
  }

  const [editTodo, setEditTodo] = useState(null)

  const handleEdit = (el) => {
    setEditId(el.id)
    setEditTodo(el)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    if (editId) {
      const todos = {
        name: formData.get('name'),
        description: formData.get('description'),
        userId: Number(formData.get('userId'))
      }

      await editData({ id: editId, todos })
      setEditId(null)
      setEditTodo(null)
    } else {
      await addData(formData)
    }

    refreshData()
    form.reset()
  }
  return (
    <div>
      <h1>AsyncTodoWithJotai</h1>
      <form action="" onSubmit={handleSubmit}>
        <input type="file" name="images" required />
        <input type="text" name="name" placeholder="name" required defaultValue={editTodo?.name || ''}/>
        <input type="text" name="description" placeholder="description" required defaultValue={editTodo?.description || ''}/>
        <select name="userId" required>
          {
            users?.data?.map(el => {
              return <option value={el.id} key={el.id}>
                {el.name}
              </option>
            })
          }
        </select>
        <Button type="submit">submit</Button>
      </form>
      {
        data?.data?.map(el => {
          return <div>
            <h1>{el.name}</h1>
            <p>{el.description}</p>
            <Button onClick={() => hendleDelete(el.id)}>delete</Button>
            <Button onClick={() => handleEdit(el)}>edit</Button>
          </div>
        })
      }
    </div>
  )
}

export default AsyncTodoWithJotai