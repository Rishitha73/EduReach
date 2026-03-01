import {useState} from 'react';
import {api} from '../services/api';
import {useNavigate} from 'react-router-dom'


const Login=()=>{
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const navigate=useNavigate();

    const handleLogin=async()=>{
        const res=await api.post('auth/login',{email,password});
        localStorage.setItem("token",res.data.token);
        navigate('/dashboard');
    };

    
    return(
        <div>
            <h1>Login Page</h1>
            <input placeholder="Email"
             onChange={(e)=>setEmail(e.target.value)}/>
             
            <input type="password" 
            placeholder="password" 
            onChange={(e)=>setPassword(e.target.value)}/>
        </div>
    );
};


export default Login;