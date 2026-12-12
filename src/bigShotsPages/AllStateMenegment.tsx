import { useDispatch, useSelector } from "react-redux"
import { todoList } from "../store/zus-store-todo"
import { useAtomValue, useSetAtom } from "jotai"
import { addDataAtom, dataAtom, deleteDataAtom, editDataAtom } from "../atoms/todo"
import { Button } from "../components/ui/button"
import { reduxAddData, reduxDeleteData, reduxEditData } from "../reducers/todoWithReduxToolkit"
import { useState } from "react"

const AllStateMenegment = () => {
    const reduxData = useSelector((state) => state.syncTodoList.data)
    const zustandData = todoList((state) => state.data)
    const jotaiData = useAtomValue(dataAtom)

    const zustandDeleteData = todoList((state) => state.useDelete)
    const zustandAddData = todoList((state) => state.useAdd)
    const zustandEditData = todoList((state) => state.useEdit)

    const jotaiDeleteData = useSetAtom(deleteDataAtom)
    const jotaiAddData = useSetAtom(addDataAtom)
    const jotaiEditData = useSetAtom(editDataAtom)

    const [name, setName] = useState('')
    const [age, setAge] = useState('')
    const [sourname, setSourname] = useState('')
    const [job, setJob] = useState('')
    const [adress, setAdress] = useState('')
    const [status, setStatus] = useState('')

    const [editId, setEditId] = useState(null)

    const dispatch = useDispatch()

    const handleSubmit = (event) => {
        event.preventDefault()

        if (editId === null) {
            const id = Date.now()

            dispatch(reduxAddData({
                id: id,
                name: name,
                job: job
            }))

            zustandAddData({
                id: id,
                sourname: sourname,
                age: age
            })

            jotaiAddData({
                id: id,
                adress: adress,
                status: status
            })

        } else {
            dispatch(reduxEditData({
                id: editId,
                name: name,
                job: job
            }))

            zustandEditData(editId, {
                id: editId,
                sourname: sourname,
                age: age
            })

            jotaiEditData(editId, {
                id: editId,
                adress: adress,
                status: status
            })

            setEditId(null)
        }

        setName('')
        setAge('')
        setSourname('')
        setJob('')
        setAdress('')
        setStatus('')
    }

    const allSM = reduxData.map(e => {
        return {
            ...e,
            ...zustandData.find(el => el.id === e.id),
            ...jotaiData.find(el => el.id === e.id)
        }
    })

    return (
        <div>
            <form action="" onSubmit={handleSubmit}>
                <input type="text" placeholder="name" value={name} onChange={e => setName(e.target.value)} />
                <input type="text" placeholder="age" value={age} onChange={e => setAge(e.target.value)} />
                <input type="text" placeholder="sourname" value={sourname} onChange={e => setSourname(e.target.value)} />
                <input type="text" placeholder="job" value={job} onChange={e => setJob(e.target.value)} />
                <input type="text" placeholder="adress" value={adress} onChange={e => setAdress(e.target.value)} />
                <input type="text" placeholder="status" value={status} onChange={e => setStatus(e.target.value)} />

                <Button>{editId !== null ? 'update' : 'save'}</Button>
            </form>

            <input type="text" placeholder="search" />

            {
                allSM.map(el => {
                    return <div key={el.id}>
                        <h1>{el.name}</h1>
                        <h1>{el.age}</h1>
                        <h1>{el.sourname}</h1>
                        <h1>{el.job}</h1>
                        <h1>{el.adress}</h1>
                        <h1>{el.status}</h1>

                        <Button onClick={() => {
                            zustandDeleteData(el.id)
                            jotaiDeleteData(el.id)
                            dispatch(reduxDeleteData(el.id))
                        }}>
                            delete
                        </Button>

                        <Button onClick={() => {
                            setEditId(el.id)
                            setName(el.name)
                            setAge(el.age)
                            setAdress(el.adress)
                            setJob(el.job)
                            setStatus(String(el.status ?? ''))
                            setSourname(el.sourname)
                        }}>
                            edit
                        </Button>
                    </div>
                })
            }
        </div>
    )
}

export default AllStateMenegment