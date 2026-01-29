import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
       if (username && password) {
        console.log("Logging in with", username, password);
       }
    };

    const navigate = useNavigate(); 
    navigate("/dashboard")
  return (
    <div>
      <h1>Login Page</h1>
       <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
         <button onClick={handleLogin}>Login</button>
    </div>
   
  );
}

export default Login;
