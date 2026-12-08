import CounterRedux from "./pages/CounterRedux"
import TodoRedux from "./pages/TodoRedux"
import TodoRedux2 from "./pages/TodoRedux2"
import TodoRedux3 from "./pages/TodoRedux3"
import TodoRedux4 from "./pages/TodoRedux4"
import TodoRedux5 from "./pages/TodoRedux5"

const App = () => {
  return (
    <div>
      <CounterRedux/>
      <br />
      <TodoRedux/>
      <br />
      <TodoRedux2/>
      <br />
      <TodoRedux3/>
      <br />
      <TodoRedux4/>
      <br />
      <TodoRedux5/>
    </div>
  )
}

export default App