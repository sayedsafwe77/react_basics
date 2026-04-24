import { useEffect, useState } from "react";
import type { Todo } from "../../types/basic";
import { useLoaderData, useParams } from "react-router";

export default function Show() {
  const todo = useLoaderData();

  return (
    <>
      <h1>Show Todo Page</h1>
      <p>{todo.todo}</p>
    </>
  );
}
