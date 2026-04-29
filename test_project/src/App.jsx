import { useEffect, useState } from 'react';
import './App.css';

function App() {
const [input, setInput] = useState('');
const [todos, setTodos] = useState([]);

useEffect(() => {
  fetch("http://localhost:3000/todos").then(res => res.json()).then(data => setTodos(data));
}, [])

const handleAddTodo = async () => {
  if(!input) return;

  const res = await fetch("http://localhost:3000/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({title: input})
  });

  const data = await res.json();
  setTodos(data);
  setInput('');
}

  return (
    <div className='page'>
      <h3 className='page-title'>Todos</h3>
      
      <div className='page-container'>
      <input value={input} onChange={(event) => setInput(event.target.value)} className='page-input'></input>
      <button onClick={handleAddTodo} className='page-button'>Add</button>
      </div>

      <ol className='todo-list'>
        {[...todos].reverse().map(todo => (
          <li className='todo-item' key={todo.id}>{todo.title}</li>
        ))}
      </ol>
    </div>
  )
}

export default App
