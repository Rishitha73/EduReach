import {useState} from 'react';
import {api} from '../services/api';

const Signup=()=>{
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    
    const handleSignup =async ()=>{
        await api.post("/auth/signup",{name,email,password});
        alert("Signup Successful");
    }

    return(
        <div>
            <h1>Signup Page</h1>
            <input placeholder="Name"
            type="text"
             onChange={(e)=>setName(e.target.value)}/>
             
            <input placeholder="Email"
            type="email"
             onChange={(e)=>setEmail(e.target.value)}/>
             
            <input type="password" 
            placeholder="password" 
            onChange={(e)=>setPassword(e.target.value)}/>
        </div>
    );
}

export default Signup;