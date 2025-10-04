import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { checkAuthentication, getToken } from "../../helper/authHelper";

function Dashboard() {
  const navigate = useNavigate();
  const token = getToken();

  useEffect(() => {
    if (token) {
      checkAuthentication()
        .then((isAuth) => {
          if (!isAuth) {
            localStorage.removeItem("token");
            navigate("/login");
          }
        })
        .catch((error) => {
          throw error;
        });
    } else {
      navigate("/login");
    }
  }, []);
  return (
    <>
      <div>
        <h1> Dashboard </h1>
      </div>
    </>
  );
}

export default Dashboard;
