import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/Layout";
import { CarDetail } from "./pages/Car";
import { Dashboard } from "./pages/Dashboard";
import { New } from "./pages/Dashboard/New";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { NotFound } from "./pages/NotFound";
import { Register } from "./pages/Register";
import { Private } from "./routes/Privates";

const router = createBrowserRouter([
  {
    element: <Layout />,

    children: [
      { path: "/", element: <Home /> },
      { path: "/car/:id", element: <CarDetail /> },
      {
        path: "/dashboard",
        element: (
          <Private>
            <Dashboard />
          </Private>
        ),
      },
      {
        path: "/dashboard/new",
        element: (
          <Private>
            <New />
          </Private>
        ),
      },
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },

  { path: "*", element: <NotFound /> },
]);

export { router };
