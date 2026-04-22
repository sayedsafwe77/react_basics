import { useEffect, useState } from "react";
import type { Todo } from "../../types/basic";
import { useParams } from "react-router";

export default function Show() {
  const { todo_id: id, user_id } = useParams();
  const [todo, setTodo] = useState<Todo>({});
  useEffect(() => {
    fetch(`https://dummyjson.com/todos/${id}`)
      .then((res) => res.json())
      .then((data) => setTodo(data));
  }, []);
  return (
    <>
      <h1>Show Todo Page</h1>
      <p>{todo.todo}</p>
    </>
  );
}
