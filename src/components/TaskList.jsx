// src/components/TaskList.jsx
import { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([]); // tasks list
  const [newTask, setNewTask] = useState(""); // input value
  const [editingIndex, setEditingIndex] = useState(null); // track which task is being edited
  const [editText, setEditText] = useState(""); // text for editing

  // Add task
  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]);
    setNewTask(""); // clear input
  };

  // Delete task
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Start editing
  const startEdit = (index) => {
    setEditingIndex(index);
    setEditText(tasks[index]);
  };

  // Save edited task
  const saveEdit = () => {
    if (editText.trim() === "") return;
    const updatedTasks = [...tasks];
    updatedTasks[editingIndex] = editText;
    setTasks(updatedTasks);
    setEditingIndex(null);
    setEditText("");
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "10px", margin: "20px" }}>
      <h2>📝 Task List</h2>

      {/* Input + Add Button */}
      <div>
        <input
          type="text"
          placeholder="Enter a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={{ padding: "8px", width: "60%", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <button
          onClick={addTask}
          style={{ marginLeft: "10px", padding: "8px 12px", borderRadius: "5px", cursor: "pointer" }}
        >
          ➕ Add
        </button>
      </div>

      {/* Task List */}
      <ul style={{ marginTop: "20px", listStyleType: "none", padding: 0 }}>
        {tasks.map((task, index) => (
          <li
            key={index}
            style={{
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "#f9f9f9",
              padding: "8px",
              borderRadius: "5px",
            }}
          >
            {/* Edit Mode */}
            {editingIndex === index ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  style={{ flex: 1, padding: "6px", borderRadius: "5px", border: "1px solid #ccc" }}
                />
                <button
                  onClick={saveEdit}
                  style={{ marginLeft: "10px", padding: "6px 10px", borderRadius: "5px", cursor: "pointer" }}
                >
                  💾 Save
                </button>
              </>
            ) : (
              <>
                <span>{task}</span>
                <div>
                  <button
                    onClick={() => startEdit(index)}
                    style={{ marginRight: "10px", padding: "6px 10px", borderRadius: "5px", cursor: "pointer" }}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => deleteTask(index)}
                    style={{ padding: "6px 10px", borderRadius: "5px", cursor: "pointer", background: "#ff4d4d", color: "white" }}
                  >
                    ❌ Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
