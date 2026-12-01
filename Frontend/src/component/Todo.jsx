import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import React,{useState} from 'react';
import { Card,CardHeader,CardTitle } from '../components/ui/card';
const Todo = () => {
    const [todos,setTodos] = useState([{
        task:"Reading",
        completed:false
    }]);
    const [task,setTask] = useState("");

    const handleChange =(e)=>{
       setTask(e.target.value);
    }

    const handleEdit = (e)=>{
        set
    }

    const handleDelete = (e)=>{

    }

    const handleAddorEdit = ()=>{

    }

  return (
    <div>
        <form>
            <label>Task: </label>
            <Input type="text"
            placeholder="Enter the task"
            name="task"
            value={task}
            onChange={(e)=>handleChange(e)}/>
            <Button variant ='outline'>✏️</Button>
            <Button variant ='destructive'>🗑️</Button>
        </form>
        {todos.map((todo)=>(
            <Card>
              <CardHeader>
                <CardTitle>{todo.task}</CardTitle>   
              </CardHeader>
           </Card>
        ))}
    </div>
  )
}

export default Todo