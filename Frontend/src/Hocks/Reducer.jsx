import React, { useReducer } from 'react';
import { Button } from '@/components/ui/button'
const reducer =(state,action) =>{
    switch(action.type){
        case "INC":
            return {count: state.count+1};
        case "DESC":
            return {count: state.count-1};
        case "RESET":
            return {count:0};
        default:
            return state;
    }
}
const Reducer = () => {
    const  [state,dispatched]= useReducer(reducer,{count:0});
  return (
    <div>
        <h1>Count: {state.count}</h1>
        <Button variant="destructive" onClick={()=>dispatched({type:"INC"})}>+</Button>
        <Button onClick={()=>dispatched({type:"RESET"})}>🔁</Button>
        <Button onClick={()=>dispatched({type:"DESC"})}>-</Button>
    </div>
  )
}

export default Reducer