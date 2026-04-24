import { useLoaderData } from "react-router";

export default function Profile() {
  const user = useLoaderData();
  return (
    <>
      <h1>{user.username}</h1>
      <img src={user.image} alt="" />
    </>
  );
}
