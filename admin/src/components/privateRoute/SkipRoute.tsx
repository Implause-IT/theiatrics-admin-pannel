import { Navigate } from "react-router-dom";
import { isLoggedIn } from "../../helper/authHelper";
import React from "react";

function SkipRoute({ children }: { children: JSX.Element }) {
  if (isLoggedIn()) {
    return <Navigate to={"/dashboard"} replace />;
  }

  return children;
}
export default SkipRoute;
