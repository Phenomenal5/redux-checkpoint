import TaskList from './component/TaskList';
import TaskForm from './component/TaskForm';
import { useState } from 'react';


const App = () => {
  const [taskToEdit, setTaskToEdit] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">PhenoFlow</h1>
          <p className="text-gray-500 mt-2">Manage your daily tasks efficiently.</p>
        </header>
        <TaskForm taskToEdit={taskToEdit} setTaskToEdit={setTaskToEdit} />

        <TaskList setTaskToEdit={setTaskToEdit} />
      </div>
    </div>
  );
};

export default App;