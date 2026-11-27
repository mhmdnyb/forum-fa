import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import auth from "../services/auth";
function PublicRoutes() {
  const [user, setUser] = useState<boolean | "pending">("pending");
  useEffect(() => {
    auth(setUser);
  }, []);
  if (user === "pending") {
    return <div>Loading</div>;
  }
  if (!user) {
    return <Navigate to={"/dashboard"} replace={true}></Navigate>;
  } else {
    return <Outlet></Outlet>;
  }
  // !user ? (
  //   <Navigate to={"/dashboard"} replace={"true"}></Navigate>
  // ) : (
  //   <Outlet></Outlet>
  // );
}
export default PublicRoutes;
