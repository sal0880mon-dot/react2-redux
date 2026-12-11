import { useAtom } from "jotai"
import { counterAtom } from "../atoms/counter"
import { Button } from "../components/ui/button"

const CounterWithJotai = () => {
    const [count,setCount]=useAtom(counterAtom)
  return (
    <div>
        <h1>CounterWithJotai</h1>
        <h1>{count}</h1>

        <Button onClick={()=>setCount(count+1)}>+</Button>
        <Button onClick={()=>setCount(count-1)}>-</Button>
        <Button onClick={()=>setCount(0)}>reset</Button>
    </div>
  )
}

export default CounterWithJotai