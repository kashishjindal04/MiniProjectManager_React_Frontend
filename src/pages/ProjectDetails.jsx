import React, {useEffect, useState} from "react";
import API from "../api";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function ProjectDetails(){
  const { id } = useParams();
  const [project,setProject]=useState(null);
  const [taskTitle,setTaskTitle]=useState("");
  const [estimatedHours,setEstimatedHours]=useState(1);
  const [schedule,setSchedule]=useState(null);

  useEffect(()=>{ fetch(); },[id]);
  async function fetch(){ try{ const res = await API.get(`/projects/${id}`); setProject(res.data); }catch(e){ } }

  async function addTask(e){
    e.preventDefault();
    try{
      await API.post(`/projects/${id}/tasks`, { title: taskTitle, estimatedHours, dueDate: null });
      setTaskTitle(""); setEstimatedHours(1); fetch(); toast.success("Task added");
    }catch(err){ toast.error("Failed"); }
  }

  async function genSchedule(){
    try{
      const res = await API.post(`/projects/${id}/schedule`, { workingHoursPerDay: 6 });
      setSchedule(res.data);
    }catch(err){ toast.error("Failed to generate schedule"); }
  }

  if(!project) return <div className="card">Loading...</div>;
  return (<div>
    <div className="card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <h4>Tasks</h4>
      <ul>{project.tasks.map(t=> <li key={t._id}>{t.title} - {t.isCompleted ? "Done":"Open"}</li>)}</ul>
      <form onSubmit={addTask}>
        <div className="row">
          <input value={taskTitle} onChange={e=>setTaskTitle(e.target.value)} placeholder="Task title"/>
          <input type="number" min="0.1" step="0.1" value={estimatedHours} onChange={e=>setEstimatedHours(Number(e.target.value))} placeholder="Hours"/>
        </div>
        <button>Add Task</button>
      </form>
      <button onClick={genSchedule}>Generate Smart Schedule</button>
    </div>

    {schedule && <div className="card">
      <h4>Schedule</h4>
      <ul>
        {schedule.map(s=> <li key={s.taskId}><strong>{s.title}</strong>: {new Date(s.start).toLocaleString()} → {new Date(s.end).toLocaleString()} ({s.hoursAllocated} hrs)</li>)}
      </ul>
    </div>}
  </div>);
}
