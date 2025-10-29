import React, {useState} from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login(){
  const [email,setEmail]=useState(""); const [pw,setPw]=useState("");
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      const res = await API.post("/auth/login", { email, password: pw });
      localStorage.setItem("token", res.data.token);
      toast.success("Logged in");
      nav("/");
    }catch(err){ toast.error(err?.response?.data?.message || "Login failed"); }
  }

  return (
    <div className="card">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
        <input value={pw} onChange={e=>setPw(e.target.value)} placeholder="Password" type="password"/>
        <button>Login</button>
      </form>
    </div>
  );
}
