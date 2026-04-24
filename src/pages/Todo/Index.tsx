import { useEffect, useState } from "react";
import type { Todo } from "../../types/basic";
import { Link, useLoaderData } from "react-router";

export default function Index() {
  const { todos } = useLoaderData<{ todos: Todo[] }>();

  return (
    <>
      <div className="todo-list">
        <h1>Todo List</h1>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <Link className="todo-link" to={`/todo/${todo.id}`}>
                {todo.todo}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
