import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addData, deleteData, getData, getUser } from "../reducers/asyncTodo"
import { Button } from "../components/ui/button"

const AsyncTodoWithRedux = () => {
  const { data, users, totalPages } = useSelector((store) => store.asyncTodo)
  const dispatch = useDispatch()

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    dispatch(getData({ search, page }))
    dispatch(getUser())
  }, [dispatch, search, page])

  const handleDelete = (id) => {
    dispatch(deleteData(id))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData()
    formData.append('images', event.target.images.files[0])
    formData.append('name', event.target.name.value)
    formData.append('description', event.target.description.value)
    formData.append('userId', event.target.userId.value)
    dispatch(addData(formData))
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="file" name="images" />
        <input type="text" placeholder="name" name="name" />
        <input type="text" placeholder="description" name="description" />
        <select name="userId">
          {
            users.map((el) => {
              return <option value={el.id}>
                {el.name}
              </option>
            })
          }
        </select>
        <Button type="submit">add</Button>
      </form>

      <input type="search" placeholder="search" value={search} onChange={e => { setSearch(e.target.value), setPage(1) }} />

      {
        data.map((el) => (
          <div key={el.id}>
            <img src={el.images} alt="" />
            <h1>{el.name}</h1>
            <p>{el.description}</p>
            <input type="checkbox" value={el.isCompleted}/>
            <p>{el.isCompleted?'completed':'unCompleted'}</p>
            <button onClick={() => handleDelete(el.id)}>delete</button>
          </div>
        ))}

      <div>
        <Button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </Button>
        <span>{page} / {totalPages}</span>

        <Button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}

export default AsyncTodoWithRedux