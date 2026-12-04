import React,{useState} from 'react'
import { Textarea } from '../components/ui/textarea'
import { Button} from '../components/ui/button'
import axios from 'axios';
const AIChat = () => {
    const[question,setQuestion] = useState('');
    const[answer,setAnswer] = useState('');
    const API = 'http://localhost:3000';
    const getAnswer = async(e)=>{
        e.preventDefault();
        setAnswer(``);
        try{
         const response = await axios.post(`${API}/chat/openrouter`,{question});
         setAnswer(response.data.answer);
        }catch(err){
            console.log(err);
        }
        setQuestion('');
    }
  return (
    <div>
      <form onSubmit={getAnswer}>
        <h1>AI Chat</h1>
        <Textarea
         placeholder ="Enter the question..."
         value={question}
         onChange={(e)=>setQuestion(e.target.value)}></Textarea>
        <Button type="submit">Send✈️</Button>
       </form>
       <p>{answer}</p>
    </div>
  )
}

export default AIChat