import React, {useState} from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Register(){
  const [email,setEmail]=useState(""); const [pw,setPw]=useState("");
  const nav = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      await API.post("/auth/register", { email, password: pw });
      toast.success("Registered - please login");
      nav("/login");
    }catch(err){ toast.error(err?.response?.data?.message || "Registration failed"); }
  }

  return (
    <div className="card">
      <h3>Register</h3>
      <form onSubmit={submit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
        <input value={pw} onChange={e=>setPw(e.target.value)} placeholder="Password" type="password"/>
        <button>Register</button>
      </form>
    </div>
  );
}
