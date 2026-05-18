import { useContext } from "react"
import { CountContext } from "../context/CountContext.jsx"

export const Counter = () => {
  const {count, setCount} = useContext(CountContext);

  return (
    <>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </>
  )
}
