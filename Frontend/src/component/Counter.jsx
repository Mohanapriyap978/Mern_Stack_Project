import React,{useState} from 'react'

const Counter = () => {
    //const [count,setState] = useState(initialValue);
    const [count,setCount] = useState(0);
    const handleIncrement=()=>{
        setCount(count=>count+1);
        setCount(count=>count+1);
        setCount(count=>count+1);
    }
  return (
    <div>
        <h1>Counter Application</h1>
      <p>Count:{count}</p>
      <button onClick={handleIncrement}>INCREMENT</button>
      <button onClick={()=>setCount(0)}>RESET</button>
      <button onClick={()=>setCount(count-1)}>DECREMENT</button>
    </div>
  )
}

export default Counter