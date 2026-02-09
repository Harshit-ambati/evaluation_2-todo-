import { useState } from "react";
import "./App.css";
function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); 
  const addTask = () => {
    if (text === "") return;
    setTasks([...tasks, { text: text, done: false }]);
    setText("");
  };
  const toggleTask = (index) => {
    const temp = [...tasks];
    temp[index].done = !temp[index].done;
    setTasks(temp);
  };
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  const completed = tasks.filter(t => t.done).length;
  const pending = tasks.length - completed;
  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.done;
    if (filter === "pending") return !task.done;
    return true;
  });
  return (
    <div className="container">
      <div className="box">
        <h2>Todo</h2>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New task"
        />
        <button onClick={addTask}>Add</button>

        <div className="stats">
          <p>Pending: {pending}</p>
          <p>Completed: {completed}</p>
        </div>
        <div className="filters">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("pending")}>Pending</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
        </div>
        <ul>
          {filteredTasks.map((task, i) => (
            <li key={i}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(i)}
              />
              {task.done ? <s>{task.text}</s> : task.text}
              <button onClick={() => deleteTask(i)}>X</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default App;
