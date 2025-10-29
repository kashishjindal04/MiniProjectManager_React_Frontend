import React, {useEffect, useState} from "react";
import API from "../api";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Dashboard(){
  const [projects,setProjects]=useState([]); const [title,setTitle]=useState(""); const [desc,setDesc]=useState("");

  useEffect(()=>{ fetchProjects(); },[]);
  async function fetchProjects(){ try{ const res = await API.get("/projects"); setProjects(res.data); }catch(e){ /* ignore */ } }

  async function create(e){
    e.preventDefault();
    try{
      await API.post("/projects", { title, description: desc });
      setTitle(""); setDesc(""); fetchProjects(); toast.success("Project created");
    }catch(err){ toast.error("Failed"); }
  }

  return (<div>
    <div className="card">
      <h3>Create Project</h3>
      <form onSubmit={create}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title"/>
        <input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description"/>
        <button>Create</button>
      </form>
    </div>

    <div className="card">
      <h3>Your Projects</h3>
      {projects.length===0 && <p className="muted">No projects yet</p>}
      <ul>
        {projects.map(p=> <li key={p._id}><Link to={`/projects/${p._id}`}>{p.title}</Link></li>)}
      </ul>
    </div>
  </div>);
}
