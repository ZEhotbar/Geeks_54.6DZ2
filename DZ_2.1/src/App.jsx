import { useEffect } from "react";
import { useTodoStore } from "./store/useTodoStore";

function App() {
  const { todos, loading, fetchTodos, toggleTodo } = useTodoStore();

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="container">
      <h1>Todo List (Zustand)</h1>

      {loading && <p>Загрузка...</p>}

      {todos.map((todo) => (
        <div key={todo.id} className="todo">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
          />

          <span
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
            }}
          >
            {todo.title}
          </span>
        </div>
      ))}
    </div>
  );
}

export default App;
