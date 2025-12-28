# React Redux To-Do App

This project is a simple to-do app built with React and Redux. It allows you to add, edit, filter, and manage tasks globally through a Redux store. The app demonstrates the use of React functional components and Redux for global state management.

## Features

- **Display Tasks:** View a list of all your to-dos.
- **Add Task:** Add a new task with a description.
- **Edit Task:** Update the description of an existing task.
- **Filter Tasks:** Filter tasks by completion status (Done / Not Done / All).
- **Toggle Done:** Mark tasks as done or not done.
- **Global State with Redux:** Manage tasks from a centralized Redux store.

## Components

- **AddTask:** Form/input to add a new to-do item.
- **ListTask:** Renders the list of tasks, optionally filtered by status.
- **Task:** Displays a single task with its description, done status, and actions (edit/toggle).

## Task Attributes

Each task has the following attributes:

- `id`: A unique identifier for the task.
- `description`: The text/content of the task.
- `isDone`: A boolean indicating whether the task is completed or not.

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <https://github.com/Phenomenal5/redux-checkpoint.git>
   cd react-redux-todo-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the app:**
   ```bash
   npm start
   ```

4. **Open `http://localhost:3000` to view it in your browser.**

## Folder Structure

```bash
react-redux-todo-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddTask.jsx
│   │   ├── ListTask.jsx
│   │   └── Task.jsx
│   ├── redux/
│   │   ├── store.js        # Redux store configuration
│   │   └── tasksReducer.js # or tasksSlice.js, handles task actions/reducer
│   ├── App.js
│   ├── index.js
│   └── ...other files (styles, etc.)
├── package.json
└── README.md
```

*(Adjust file names/paths here if your actual structure differs.)*

## Usage

- Use the **AddTask** input/form to add a new to-do (description is required).
- Click a **Done/Not Done** button or checkbox on a task to toggle its `isDone` state.
- Click **Edit** on a task to modify its description.
- Use filter controls (e.g., **All / Done / Not Done**) to display tasks by status.

## Technologies Used

- React
- Redux
- React-Redux
- JavaScript (ES6+)
- CSS (for styling)

## License

This project is for educational purposes.