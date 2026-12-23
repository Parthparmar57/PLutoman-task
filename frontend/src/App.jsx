import { useState, useEffect } from "react";
import api from "./services/api.js";
import "./App.css";
import TaskForm from "./components/TaskForm.jsx";
import TaskFilter from "./components/TaskFilter.jsx";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    category: "",
    priority: ""
  });

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/tasks", {
        params: filters
      });
      // const response = await api.get("/tasks");
      setTasks(response.data.data);

    } catch (error) {
      setError("Failed to fetch tasks");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      alert("Failed to delete task");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  return (
    <div>
      <h1>AI Task Manager</h1>
      <TaskFilter
        filters={filters}
        setFilters={setFilters}
      />
      <TaskForm
        onTaskCreated={fetchTasks}
        editingTask={editingTask}
        setEditingTask={setEditingTask}
      />

      <hr />

      <h2>All Tasks</h2>

      {loading && <p>Loading tasks...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && tasks.length === 0 && (
        <p>No tasks found</p>
      )}

      {tasks.map((task) => (
        <div key={task._id}>
          <h2>{task.title}</h2>

          <p>{task.description}</p>
          <p>Category: {task.category}</p>
          <p>Status: {task.status}</p>
          <p>Priority: {task.priority}</p>
          <p>Due Date: {task.dueDate?.slice(0, 10)}</p>

          <button onClick={() => setEditingTask(task)}>
            Edit
          </button>

          <button onClick={() => handleDelete(task._id)}>
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;