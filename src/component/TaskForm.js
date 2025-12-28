import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addTask, editTask } from "../redux/action";

const TaskForm = ({ taskToEdit, setTaskToEdit }) => {
  const [task, setTask] = useState({ name: "", description: "" });
  const dispatch = useDispatch();

  // Effect to populate form when the user clicks 'Edit' on a task
  useEffect(() => {
    if (taskToEdit) {
      setTask(taskToEdit);
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.name.trim()) return; // Prevent adding empty tasks
    if (!task.description.trim()) return; // Prevent adding tasks without description
    if (!task.name || !task.description) return; // Basic validation

    // Decide whether to add a new task or edit an existing one
    if (taskToEdit) {
      dispatch(editTask(taskToEdit.id, task));
    } else {
      dispatch(addTask(task));
    }
    setTask({ name: "", description: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-100"
    >
      <h3 className="text-xl font-bold mb-4 text-gray-800">
        {taskToEdit ? "✏️ Edit Task" : "➕ Add New Task"}
      </h3>
      <div className="flex flex-col gap-4">
        {/* Input for task name */}
        <input
          type="text"
          placeholder="Task Name"
          className="p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
          value={task.name}
          onChange={(e) => setTask({ ...task, name: e.target.value })}
        />
        {/* Input for task description */}
        <textarea
          placeholder="Description"
          className="p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none h-24"
          value={task.description}
          onChange={(e) => setTask({ ...task, description: e.target.value })}
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition"
          >
            {taskToEdit ? "Update Task" : "Add Task"}
          </button>
          {/* Cancel button */}
          {taskToEdit && (
            <button
              onClick={() => {
                setTaskToEdit(null);
                setTask({ name: "", description: "" });
              }}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
};

export default TaskForm;
