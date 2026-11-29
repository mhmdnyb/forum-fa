import axios from "axios";
import Cookies from "js-cookie";
export default (setUser) => {
  const accessToken = Cookies.get("token");
  const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
  });

  api
    .post(
      "/users/auth",
      {},
      {
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
      },
    )
    .then((res) => {
      const token = res.data.token;
      if (token) {
        Cookies.set("token", token);
      }

      setUser(false);
    })
    .catch(() => {
      setUser(true);
    });
};
