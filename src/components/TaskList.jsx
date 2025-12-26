import api from "../api/axios";

export default function TaskList({ tasks, refresh }) {
  const deleteTask = async (id) => {
    await api.delete(`/api/tasks/${id}`);
    refresh();
  };

  const toggleTask = async (id) => {
    await api.patch(`/api/tasks/${id}/complete`);
    refresh();
  };

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task._id}>
          <span
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
            onClick={() => toggleTask(task._id)}
          >
            {task.title}
          </span>
          <button onClick={() => deleteTask(task._id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}
