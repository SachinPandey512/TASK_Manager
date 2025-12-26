import { useState } from "react";
import api from "../api/axios";

export default function TaskForm({ refresh }) {
  const [title, setTitle] = useState("");

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await api.post("/api/tasks", { title });
    setTitle("");
    refresh();
  };

  return (
    <form onSubmit={addTask}>
      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}
