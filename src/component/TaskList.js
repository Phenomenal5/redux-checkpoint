import React, { useCallback, useState } from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

const TaskList = ({ setTaskToEdit }) => {
  const [filter, setFilter] = useState("");
  const tasks = useSelector((state) => state.tasks);

  // Filter tasks based on completion status
  const filterByStatus = useCallback(() => {
    if (filter === "completed") {
      return tasks.filter((task) => task.completed === true);
    }

    return tasks;
  }, [tasks, filter]);

  return (
    <div className="mt-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Your Tasks
        </h2>

        <div className="flex gap-4 mb-6">
          {/* Filter button for all tasks */}
          <button
            onClick={() => setFilter("")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            All
          </button>
          {/* Filter button for completed tasks */}
          <button
            onClick={() => setFilter("completed")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Completed
          </button>
        </div>
      </div>

      {tasks.length === 0 ? (
        <p className="text-center text-gray-400 italic py-10">
          No tasks yet. Start by adding one above!
        </p>
      ) : (
        filterByStatus().map((task) => (
          <Task key={task.id} task={task} setTaskToEdit={setTaskToEdit} />
        ))
      )}
    </div>
  );
};

export default TaskList;
