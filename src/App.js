import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditValue(tasks[index]);
  };

  const updateTask = () => {
    if (editValue.trim() === "") return;

    const updated = [...tasks];
    updated[editIndex] = editValue;

    setTasks(updated);
    setEditIndex(null);
    setEditValue("");
  };

  return (
    <div className="container">
      <h1>TODO Application</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {editIndex !== null && (
        <div className="input-section">
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
          />
          <button onClick={updateTask}>Update</button>
        </div>
      )}

      <ol>
        {tasks.map((item, index) => (
          <li key={index}>
            {item}

            <div>
              <button onClick={() => startEdit(index)}>Edit</button>
              <button onClick={() => deleteTask(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default App;