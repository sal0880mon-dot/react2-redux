import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../store/store"
import { Button } from "../components/ui/button"
import { decrement, increment, incrementByAmount } from "../reducers/counter"

const CounterRedux = () => {
  const {value}=useSelector((store:RootState)=>store.count)
  const dispatch=useDispatch()
  return (
    <>
    <Button onClick={()=>dispatch(increment())}>+</Button>
      <h1>{value}</h1>
    <Button onClick={()=>dispatch(decrement())}>-</Button>
    <Button onClick={()=>dispatch(incrementByAmount(5))}>5</Button>
    </>
  )
}

export default CounterRedux