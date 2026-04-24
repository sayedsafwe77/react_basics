export async function todoLoader() {
  const res = await fetch("https://dummyjson.com/todos");
  return await res.json();
}
export async function getTodo({ params }: { params: { id: string } }) {
  const res = await fetch(`https://dummyjson.com/todos/${params.id}`);
  return res.json();
}

export async function getAuthUser() {
  const accessToken = sessionStorage.getItem("accessToken");
  const res = await fetch("https://dummyjson.com/auth/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`, // Pass JWT via Authorization header
    },
    credentials: "include", // Include cookies (e.g., accessToken) in the request
  });
  const data = await res.json();

  return data;
}
