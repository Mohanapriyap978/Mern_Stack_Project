import React,{useState} from 'react'
import { Textarea } from '../components/ui/textarea'
import { Button} from '../components/ui/button'
import axios from 'axios';
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm';

const AIChat = () => {
    const[question,setQuestion] = useState('');
    const[answer,setAnswer] = useState('');
    const API = 'https://mern-stack-project-hqz9.onrender.com';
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
       {answer && 
        <div>
         <h1>AI - Response</h1>
         <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown> 
        </div>}
    </div>
  )
}

export default AIChat