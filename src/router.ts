import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import App from "./App";
import Index from "./pages/Todo/Index";
import Create from "./pages/Todo/Create";
import Edit from "./pages/Todo/Edit";
import Show from "./pages/Todo/Show";
import File from "./components/File";
import { createBrowserRouter } from "react-router";
import { getAuthUser, getTodo, todoLoader } from "./loaders";
import { createTodo, loginAction } from "./actions";
import { authMiddleware } from "./middleware";
import Login from "./pages/Login";

export default createBrowserRouter([
  {
    Component: MainLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/profile",
        loader: getAuthUser,
        middleware: [authMiddleware],
        Component: Profile,
      },
      {
        path: "/about",
        Component: App,
      },
      {
        path: "/login",
        action: loginAction,
        Component: Login,
      },
      {
        path: "/todo",
        middleware: [authMiddleware],
        children: [
          {
            index: true,
            loader: todoLoader,
            Component: Index,
          },
          {
            path: "create",
            Component: Create,
            action: createTodo,
          },
          {
            path: "edit",
            Component: Edit,
          },
          {
            path: ":id",
            loader: getTodo,
            Component: Show,
          },
          {
            path: "files/*",
            Component: File,
          },
        ],
      },
    ],
  },
]);
