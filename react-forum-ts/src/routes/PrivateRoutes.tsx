import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import auth from "../services/auth";

import Cookies from "js-cookie";
function PrivateRoutes() {
  const [user, setUser] = useState<boolean | "pending">("pending");
  useEffect(() => {
    auth(setUser);
  }, []);
  if (user === "pending") {
    return <div>Loading</div>;
  }
  if (user) {
    const cookies = Cookies.get();
    for (let cookie in cookies) {
      Cookies.remove(cookie);
    }

    return <Navigate to={"/"} replace={true}></Navigate>;
  } else {
    return <Outlet></Outlet>;
  }
  // !user ? (
  //   <Navigate to={"/dashboard"} replace={"true"}></Navigate>
  // ) : (
  //   <Outlet></Outlet>
  // );
}
export default PrivateRoutes;
