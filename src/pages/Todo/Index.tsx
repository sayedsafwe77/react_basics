import { useEffect, useState } from "react";
import type { Todo } from "../../types/basic";
import { Link } from "react-router";

export default function Index() {
  const [todos, setTodos] = useState<Todo[]>([]);
  useEffect(() => {
    fetch("https://dummyjson.com/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data.todos));
  }, []);
  return (
    <>
      <div className="todo-list">
        <h1>Todo List</h1>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <Link
                className="todo-link"
                to={`/todo/show/${todo.id}/${todo.userId}`}
              >
                {todo.todo}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
