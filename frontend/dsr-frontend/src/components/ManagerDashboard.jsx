import React, { useState, useEffect } from 'react';
import Chatbot from './Chatbot';
import '../App.css';

function ManagerDashboard({ token }) {

    // Toggle view
    const [activeView, setActiveView] = useState('tasks');

    // Data states
    const [employees, setEmployees] = useState([]);
    const [allTasks, setAllTasks] = useState([]);

    // Form states
    const [selectedEmp, setSelectedEmp] = useState("");
    const [projectName, setProjectName] = useState("");
    const [description, setDescription] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    // Fetch employees and tasks
    const fetchData = async () => {
        try {
            const headers = {
                'Authorization': `Bearer ${token}`
            };

            // Employees
            const empRes = await fetch(
                'http://localhost:8000/manager/employees',
                { headers }
            );

            const empData = await empRes.json();
            setEmployees(empData);

            if (empData.length > 0) {
                setSelectedEmp(empData[0].id);
            }

            // Tasks
            // const taskRes = await fetch(
            //     'http://localhost:8000/employee/tasks',
            //     { headers }
            // );

            // const taskData = await taskRes.json();
            // setAllTasks(taskData);

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    // Assign task
    const handleAssignTask = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:8000/tasks/all',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        employee_id: selectedEmp,
                        project_name: projectName,
                        description: description
                    })
                }
            );

            if (response.ok) {
                alert("Task assigned successfully!");

                // Clear form
                setProjectName("");
                setDescription("");

                // Refresh tasks
                fetchData();
            } else {
                alert("Failed to assign task");
            }

        } catch (error) {
            console.error("Error assigning task:", error);
            alert("Server error");
        }
    };

    return (
        <div className="container">

            {/* Sidebar */}
            <div className="sidebar">
                <h2>Manager Portal</h2>

                <nav>
                    <button
                        className={activeView === 'tasks' ? 'active' : ''}
                        onClick={() => setActiveView('tasks')}
                    >
                        Task Management
                    </button>

                    <button
                        className={activeView === 'chatbot' ? 'active' : ''}
                        onClick={() => setActiveView('chatbot')}
                    >
                        AI Insights Chatbot
                    </button>
                </nav>
            </div>

            {/* Main Content */}
            <div className="main-content">

                {activeView === 'tasks' ? (

                    <div>

                        {/* Assign Task Form */}
                        <h2>Assign New Task</h2>

                        <form
                            onSubmit={handleAssignTask}
                            style={{ marginBottom: '40px' }}
                        >

                            {/* Employee Dropdown */}
                            <select
                                value={selectedEmp}
                                onChange={(e) => setSelectedEmp(e.target.value)}
                                required
                            >
                                {employees.map(emp => (
                                    <option key={emp.id} value={emp.id}>
                                        {emp.name}
                                    </option>
                                ))}
                            </select>

                            {/* Project Name */}
                            <input
                                type="text"
                                placeholder="Project Name"
                                value={projectName}
                                onChange={(e) => setProjectName(e.target.value)}
                                required
                            />

                            {/* Description */}
                            <textarea
                                placeholder="Task Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />

                            {/* Submit */}
                            <button type="submit">
                                Assign Task
                            </button>

                        </form>

                        {/* Task Overview */}
                        <h2>Team Task Overview</h2>

                        <div className="grid">

                            {allTasks.map(task => (

                                <div key={task.id} className="card">

                                    <strong>
                                        {task.employee_name} - {task.project_name}
                                    </strong>

                                    <p>{task.description}</p>

                                    <span
                                        className={`status-${task.status.toLowerCase()}`}
                                    >
                                        {task.status.toUpperCase()}
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                ) : (

                    <div>

                        <h2>Manager Assistant</h2>

                        <p>
                            Ask about progress, trends, or employee reports.
                        </p>

                        <div
                            style={{
                                height: '500px',
                                marginTop: '20px'
                            }}
                        >
                            <Chatbot token={token} />
                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}

export default ManagerDashboard;