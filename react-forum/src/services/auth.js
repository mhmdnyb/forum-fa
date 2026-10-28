import axios from "axios";
export default (setUser) => {
  const api = axios.create({ baseURL: "http://localhost:3000" });
  api
    .get("/users/auth")
    .then(() => {
      setUser(false);
    })
    .catch(() => {
      setUser(true);
    });
};
