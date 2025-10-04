import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../../helper/authHelper";
import React from "react";

function PrivateRoute({ children }: { children: JSX.Element }) {
  if (!isLoggedIn()) {
    return <Navigate to={"/login"} replace />;
  }

  return children;
}
export default PrivateRoute;
