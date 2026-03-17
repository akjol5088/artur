import { useState, useEffect } from 'react'
import './index.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('todo-tasks');
    if (savedTasks) {
      try {
        return JSON.parse(savedTasks);
      } catch (e) {
        console.error("Failed to parse tasks from localStorage", e);
      }
    }
    return [
      { id: 1, text: 'Grab some Pizza', completed: false },
      { id: 2, text: 'Do your workout', completed: false },
      { id: 3, text: 'Hangout with friends', completed: false },
      { id: 4, text: 'Talk to Jeremy.', completed: false }
    ];
  });

  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const pendingCount = tasks.filter(task => !task.completed).length;

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      text: newTask,
      completed: false
    };
    
    setTasks([...tasks, task]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="container">
      <h1>Pending tasks ({pendingCount})</h1>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className="task-item">
            <span className={`task-content ${task.completed ? 'completed' : ''}`}>
              {task.text}
            </span>
            <div className="task-actions">
              <button 
                className="btn btn-complete"
                onClick={() => toggleTask(task.id)}
              >
                {task.completed ? 'Undo' : 'Complete'}
              </button>
              <button 
                className="btn btn-delete"
                onClick={() => deleteTask(task.id)}
              >
                x
              </button>
            </div>
          </li>
        ))}
      </ul>

      <form className="add-task-form" onSubmit={addTask}>
        <div className="input-group">
          <input 
            type="text" 
            placeholder="Add a new task" 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-add">Add Project</button>
      </form>
    </div>
  )
}

export default App
