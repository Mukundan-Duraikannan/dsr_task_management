import { useState, useEffect } from 'react';
import Chatbot from './Chatbot';

function EmployeeDashboard({ token }) {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await fetch('http://localhost:8000/tasks/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if(res.ok) {
        const data = await res.json();
        setTasks(data);
      }
    } catch (error) {
      console.error("Could not fetch tasks", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [token]);

  return (
    <div className="dashboard-layout">
      <div className="sidebar">
        <h2>My Assigned Tasks</h2>
        {tasks.length === 0 ? <p>No tasks assigned yet.</p> : null}
        {tasks.map(task => (
          <div key={task.id} className={`task-card ${task.status}`}>
            <h3>{task.title}</h3>
            <p>Project: {task.project_name}</p>
            <p>Status: <strong>{task.status.toUpperCase()}</strong></p>
          </div>
        ))}
      </div>
      
      <div className="main-content">
        <h2>DSR Assistant</h2>
        <p>Log your daily progress here. Mention the task ID or name you worked on!</p>
        <Chatbot token={token} onUpdate={fetchTasks} />
      </div>
    </div>
  );
}

export default EmployeeDashboard;