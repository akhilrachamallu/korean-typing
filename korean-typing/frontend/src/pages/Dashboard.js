import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const nav = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    nav("/");
  };

  return (
    <div className="container">
      <h2>Dashboard</h2>

      <button onClick={() => nav("/practice")}>Start Practice</button>

      <br/><br/>

      <button onClick={logout}>Logout</button>
    </div>
  );
}
