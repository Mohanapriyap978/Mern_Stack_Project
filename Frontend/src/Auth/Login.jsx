import React,{useState} from 'react'
import {z} from 'zod';
import { useNavigate } from 'react-router-dom';
const Login = () => {
    const navigate = useNavigate();
    const [user,setUser] = useState({
        email:"mohanapriya@gmail.com",
        password:"12345678"
    })
     const [message,setMessage] =useState("");
    const userSchema = z.object({
        email : z.string().email("Invalid Email"),
        password : z.string().min(8,"Enter atleast 8 characters")
    })

    const handleChange = (e) =>{
        const {name,value} =e.target;
        setUser({...user,[name]:value});
    }
    const handleSubmit = (e)=>{
        e.preventDefault();
        const data = userSchema.safeParse(user);
        if(data.success){
          //  setMessage("Login Successful☑️");
          alert("Login Successful☑️")
            console.log(user);
            navigate('/dashboard');
        }
        else{
            //setMessage(data.error.issues[0].message);
            alert(data.error.issues[0].message);
            console.log(data);
        }
        console.log(user);
    }
   
    // const [email,setEmail] = React.useState("");
    // const [password,setPassword] = React.useState("");
    // const [message,setMessage] = React.useState("");
    // const handleSubmit=(e)=>{
    //     e.preventDefault();
    //     if(email=== "mohanapriya@gmail.com" && password ==="12345"){
    //        setMessage("Login Success");
    //     }
    //     else{
    //          setMessage("Login Failed");
    //     }
    //     // console.log(email);
    //     // console.log(password);
    
  return (
    <div>
        <form onSubmit={(e)=>handleSubmit(e)}>
            <label>Email:</label>
            <input type="email" 
            placeholder="Enter the email"
            name='email'
            value={user.email}
            onChange={(e)=>handleChange(e)} />
            <br></br>
            <br></br>
            <label>Password:</label>
            <input type="password" 
            placeholder="Enter the password"
            name='password'
            value={user.password}
            onChange={(e)=>handleChange(e)}/>
            <br></br>
            <br></br>
            <button type="Submit">Submit</button>
        </form>
        <p>{message}</p>
    </div>
  )

}
export default Login