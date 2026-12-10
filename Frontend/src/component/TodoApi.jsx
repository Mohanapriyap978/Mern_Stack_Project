import { Card, CardContent, CardHeader, CardTitle,CardAction } from '@/components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import{Label} from '../components/ui/label';
import axios from 'axios';
import React, { useState ,useEffect} from 'react';

const TodoApi = () => {
    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState(""); 
    const [editing, setEditing] = useState(false);

    const API=`https://mern-stack-project-hqz9.onrender.com/todo`;
    useEffect(()=>{
        fetchApi();
    },[]);

    const fetchApi = async()=>{
        const res= await axios.get(API,{
            withCredentials:true
        });
        setTodos(res.data);
    }
    const handleChange = (e) => {
        setTask(e.target.value); 
    };

    const handleDelete = async(id) => {
        await axios.delete(`${API}/${id}`,{
            withCredentials:true
        })
        fetchApi();
    };

    const handleEdit = (todo) => {
        setTask(todo.task);
        setEditing(todo._id);
    };

    const handleAddorEdit = async(e) => {
        e.preventDefault();

        if (editing) {
            await axios.put(`${API}/${editing}`,{task},{
                withCredentials:true
            })

            setEditing(false);
        }
        else {
           await axios.post(`${API}`,{task},{
            withCredentials:true
           })
        }
        fetchApi();
        setTask("");
    };
    const handleComplete = async(todo) => {
        await axios.put(`${API}/${todo._id}`,{completed: !todo.completed},{
            withCredentials:true
        })
        fetchApi();
    };
    return (
        <div>
            <form onSubmit={handleAddorEdit}>
                <label htmlFor="todo-task">Task :</label>

                <Input
                    type="text"
                    id="todo-task"
                    placeholder="Enter the task"
                    name="task"
                    value={task}
                    onChange={handleChange}
                />

                <Button type="submit" variant="destructive">
                    {editing ? "Update" : "Add"}
                </Button>
            </form>

            {todos.map((todo) => (
                <Card key={todo._id}>
                    <CardHeader>
                        <CardTitle>
                            <span>{todo.task}</span>
                        </CardTitle>
                        <CardAction>
                          <Button onClick={() => handleComplete(todo)}> {todo.completed ? "Completed" : "In Progress"}
                            </Button>
                        </CardAction>
                    </CardHeader>

                    <CardContent>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleEdit(todo)}
                        >
                            ✏️Edit
                        </Button>

                        <Button
                            type="button"
                            variant="destructive"
                            onClick={() => handleDelete(todo._id)}
                        >
                            🗑️Delete
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

export default TodoApi;