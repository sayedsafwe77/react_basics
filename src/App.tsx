import { useState } from "react";
import { createBrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import About from "./pages/About";
import MainLayout from "./layouts/MainLayout";
import Index from "./pages/Todo/Index";
import Show from "./pages/Todo/Show";
import Create from "./pages/Todo/Create";
import Edit from "./pages/Todo/Edit";
import File from "./components/File";
import { todoLoader } from "./loaders";

function App() {
  const [count] = useState("0");

  return (
    <>
      <Routes>
        <Route element={<MainLayout></MainLayout>}>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/profile" element={<Profile></Profile>}></Route>
          <Route path="/about" element={<About></About>}></Route>
          <Route path="/todo">
            <Route index loader={todoLoader} element={<Index></Index>}></Route>
            <Route
              path="show/:todo_id/:user_id?"
              element={<Show></Show>}
            ></Route>
            <Route path="create" element={<Create></Create>}></Route>
            <Route path="edit" element={<Edit></Edit>}></Route>

            <Route path="files/*" element={<File />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
