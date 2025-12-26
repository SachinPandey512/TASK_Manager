import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  // Memoized fetch function
  const fetchTasks = useCallback(async () => {
    try {
      const res = await api.get("/api/tasks");
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
      return [];
    }
  }, [navigate]);

  // Effect for initial data loading
  useEffect(() => {
    const loadData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
      } else {
        const tasks = await fetchTasks();
        setTasks(tasks);
      }
    };
    
    loadData();
  }, [navigate, fetchTasks]);

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Task Manager</h1>
      <button onClick={logout} style={{ marginBottom: 20 }}>
        Logout
      </button>

      {/* Task Form - refresh tasks after adding */}
      <TaskForm refresh={fetchTasks} />

      {/* Task List */}
      <TaskList tasks={tasks} refresh={fetchTasks} />
    </div>
  );
}
