import { Form } from "react-router";

export default function Create() {
  return (
    <>
      <h1>Create Todo Page</h1>
      <Form method="post">
        <input type="text" name="todo" placeholder="Enter Todo" />
        <input type="checkbox" value={1} name="completed" />
        <input type="submit" />
      </Form>
    </>
  );
}
