import { useRef } from "react";
import { useNavigate } from "react-router";

export default function Create() {
  const navigate = useNavigate();
  const TodoRef = useRef<HTMLInputElement>(null);
  const CompletedRef = useRef<HTMLInputElement>(null);
  const addTodo = (e: React.SubmitEvent) => {
    e.preventDefault();

    fetch("https://dummyjson.com/todos/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        todo: TodoRef?.current?.value,
        completed: CompletedRef.current?.checked,
        userId: 5,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        navigate("/todo");
      });
  };
  return (
    <>
      <h1>Create Todo Page</h1>
      <form onSubmit={addTodo}>
        <input type="text" ref={TodoRef} placeholder="Enter Todo" />
        <input type="checkbox" ref={CompletedRef} />
        <input type="submit" />
      </form>
    </>
  );
}
