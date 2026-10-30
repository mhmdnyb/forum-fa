import axios from "axios";
import getCookie from "./getCookie";
export default (setUser) => {
  const api = axios.create({ baseURL: "http://localhost:3000" });

  api
    .get("/users/auth", {
      headers: { Authorization: `Bearer ${getCookie()}` },
    })
    .then(() => {
      setUser(false);
    })
    .catch(() => {
      setUser(true);
    });
};
