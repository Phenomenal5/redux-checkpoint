import React from 'react'
import { useDispatch } from 'react-redux';
import { deleteTask, toggleTaskStatus } from '../redux/action';

const Task = ({ task, setTaskToEdit }) => {
  // Dispatch actions
    const dispatch = useDispatch();


    
  return (
    <div className={`p-4 mb-4 rounded-lg border-l-4 shadow-sm transition-all ${
      task.completed ? 'bg-green-50 border-green-500 opacity-75' : 'bg-white border-blue-500'
    }`}>
      {/* Task details */}
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h4 className={`text-lg font-bold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
            {task.name}
          </h4>
          <p className={`mt-1 ${task.completed ? 'line-through text-gray-400' : 'text-gray-600'}`}>
            {task.description}
          </p>
        </div>
        
        <div className="flex gap-2 ml-4">
          <button 
            onClick={() => dispatch(toggleTaskStatus(task.id))}
            className={`px-3 py-1 rounded text-sm font-medium transition ${
              task.completed ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
            }`}
          >
            {task.completed ? 'Undo' : 'Done'}
          </button>
          <button 
            onClick={() => setTaskToEdit(task)}
            className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm font-medium hover:bg-gray-200"
          >
            Edit
          </button>
          <button 
            onClick={() => dispatch(deleteTask(task.id))}
            className="bg-red-100 text-red-600 px-3 py-1 rounded text-sm font-medium hover:bg-red-200"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default Task