import { Form } from "react-router";

export default function Login() {
  return (
    <>
      <Form method="post">
        <input type="text" name="username" placeholder="Enter Username" />
        <input type="password" name="password" placeholder="Enter Password" />
        <input type="submit" />
      </Form>
    </>
  );
}
