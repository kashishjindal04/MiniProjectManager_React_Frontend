import React from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProjectDetails from "./pages/ProjectDetails";

function App(){
  const token = localStorage.getItem("token");
  return (
    <div>
      <header className="nav">
        <div className="container">
          <Link to="/" className="brand">Mini PM</Link>
          <nav>
            {token ? <>
              <Link to="/">Dashboard</Link>
            </> : <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>}
          </nav>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={ token ? <Dashboard/> : <Navigate to="/login" /> } />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/projects/:id" element={<ProjectDetails/>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
