import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    axios.get(`${API_URL}/todos`).then(res => setTodos(res.data));
  }, []);

  const addTodo = async () => {
    if (!text) return;
    const res = await axios.post(`${API_URL}/todos`, { text });
    setTodos([...todos, res.data]);
    setText("");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>📝 Todo App (Vite + Express)</h2>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter todo..."
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
