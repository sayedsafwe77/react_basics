import { redirect } from "react-router";

export async function authMiddleware({ request }, next) {
  const token = sessionStorage.getItem("accessToken");
  if (!token) {
    return redirect("/login");
  }
  await next();
}
