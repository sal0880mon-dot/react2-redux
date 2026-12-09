import AsyncTodoUserWithRedux from "./pages/AsyncTodoUserWithRedux"
import AsyncTodoWithRedux from "./pages/AsyncTodoWithRedux"
import CounterRedux from "./pages/CounterRedux"
import TodoRedux from "./pages/TodoRedux"
import TodoRedux2 from "./pages/TodoRedux2"
import TodoRedux3 from "./pages/TodoRedux3"
import TodoRedux4 from "./pages/TodoRedux4"
import TodoRedux5 from "./pages/TodoRedux5"

const App = () => {
  return (
    <>
    <div>
      <CounterRedux/>
      <hr />
      <TodoRedux/>
      <hr />
      <TodoRedux2/>
      <hr />
      <TodoRedux3/>
      <hr />
      <TodoRedux4/>
      <hr />
      <TodoRedux5/>
    </div>

    <hr />

    <div>
      <AsyncTodoWithRedux/>
      <hr />
      <AsyncTodoUserWithRedux/>
    </div>
    </>
  )
}

export default App