import React from "react";
import { Outlet, createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/login/login";
import PrivateRoute from "./components/privateRoute/PrivateRoute";
import SkipRoute from "./components/privateRoute/SkipRoute";
import Layout from "./components/Layout/Layout";
import InteriorLeads from "./pages/InteriorLeads/interior-leads";
import Dashboard from "./pages/dashboard/dashboard";
import Profile from "./pages/profile/profile";
import ItLeads from "./pages/ItLeads/itLeads";
import ImplauseBusiness from "./pages/implauseBusiness/implause-business";
import TheatricsLeads from "./pages/TheatricsLeads/theatrics-leads";

const routes = [
  // protected routes
  {
    element: (
      <PrivateRoute>
        <Layout />
      </PrivateRoute>
    ),
    children: [
      { path: "/dashboard", element: <TheatricsLeads /> },
      // { path: "/interior-leads", element: <InteriorLeads /> },
      // { path: "/it-leads", element: <ItLeads /> },
      // { path: "/implause-business-leads", element: <ImplauseBusiness /> },
      // { path: "/profile", element: <Profile /> },
    ],
  },
  // public routes
  {
    element: (
      <SkipRoute>
        <Outlet />
      </SkipRoute>
    ),
    children: [
      { path: "/", element: <Login /> },
      { path: "/login", element: <Login /> },
    ],
  },
];
const router = createBrowserRouter(routes);
function RoutesPages() {
  return <RouterProvider router={router} />;
}

export default RoutesPages;
