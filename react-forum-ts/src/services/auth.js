import axios from "axios";
import Cookies from "js-cookie";
export default (setUser) => {
  const accessToken = Cookies.get("token");
  const refreshToken = Cookies.get("refreshToken");
  const api = axios.create({ baseURL: "http://localhost:3000" });

  api
    .post(
      "/users/auth",
      { refreshToken },
      {
        headers: { Authorization: `Bearer ${accessToken}` },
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
