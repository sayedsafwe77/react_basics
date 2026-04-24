import { redirect } from "react-router";

export async function createTodo({ request }) {
  const data = await request.formData();
  const res = await fetch("https://dummyjson.com/todos/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      todo: data.get("todo"),
      completed: data.get("completed") == 1 ? true : false,
      userId: 5,
    }),
  });
  await res.json();
  return redirect("/todo");
}

export async function loginAction({ request }) {
  const data = await request.formData();
  const res = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: data.get("username"),
      password: data.get("password"),
      expiresInMins: 30, // optional, defaults to 60
    }),
  });
  const responseData = await res.json();
  sessionStorage.setItem("accessToken", responseData.accessToken);
  return redirect("/profile");
}
