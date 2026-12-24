import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Login from "./pages/Login";
import Account from "./pages/Account";
import Bookings from "./pages/Bookings";
import Users from "./pages/Users";
import Cabins from "./pages/Cabins";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import PageNotFound from "./pages/PageNotFound";
import SignUp from "./pages/SignUp";
import AppLayout from "./ui/AppLayout";

export default function App() {
  return <RouterProvider router={router} />;
}

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate replace to={"dashboard"} />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "bookings",
        element: <Bookings />,
      },
      {
        path: "cabins",
        element: <Cabins />,
      },
      {
        path: "users",
        element: <Users />,
      },

      {
        path: "settings",
        element: <Settings />,
      },
    ],
  },
  {
    path: "login",
    element: <Login />,
  },
  {
    path: "signUp",
    element: <SignUp />,
  },
  {
    path: "account",
    element: <Account />,
  },

  {
    path: "*",
    element: <PageNotFound />,
  },
]);
