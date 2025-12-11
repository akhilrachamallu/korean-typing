import React, { useState } from "react";
import { loginUser } from "../api.js";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async () => {
    if (!email || !password) return setMsg("All fields are required.");

    try {
      const res = await loginUser(email, password);
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setMsg("User not found. Please register.");
      } else {
        setMsg("Invalid credentials.");
      }
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <input 
        type="email" 
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /><br/>

      <input 
        type="password" 
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br/>

      <button onClick={handleLogin}>Login</button>
      <p>{msg}</p>

      <p>
        Not registered? <span onClick={() => nav("/register")}>Register</span>
      </p>
    </div>
  );
}
