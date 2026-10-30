import "./DashboardCard.css";
import Placeholder from "../../assets/placeholder.webp";
import { useEffect } from "react";
import axios from "axios";
import getCookie from "../../services/getCookie";
import { useState } from "react";
function DashboardCard() {
  const [data, setData] = useState({});
  useEffect(() => {
    const api = axios.create({ baseURL: "http://localhost:3000" });
    api
      .get("/dashboard", {
        headers: { Authorization: `Bearer ${getCookie()}` },
      })
      .then((res) => {
        setData(res.data);
        console.log(res.data);
      });
  }, []);
  return (
    <section className=" w-screen h-dvh flex items-center justify-center">
      <div className="flex items-center flex-col gap-y-2 bg-chrome-surface rounded sm shadow-xs shadow-black/40 px-5 py-2">
        <img
          src={Placeholder}
          width="100"
          height="100"
          className="outline-1 outline-chrome-link rounded-full"
        ></img>
        <h1 className="text-chrome-text-primary text-xl font-semibold">
          {data.username}
        </h1>
        <h2 className="text-chrome-text-secondary text-sm font-mono">
          UID: {data.id}
        </h2>
        <button className="cursor-pointer text-chrome-text-primary hover:text-chrome-text-primary/70 transition-all hover:bg-chrome-toolbar px-2.5 py-0.5 rounded-full hover:shadow-xs hover:shadow-white/10">
          User Settings
        </button>
        <button className="cursor-pointer text-chrome-text-primary hover:text-chrome-text-primary/70 transition-all hover:bg-chrome-toolbar px-2.5 py-0.5 rounded-full">
          General Settings
        </button>
        <button className="cursor-pointer text-chrome-text-primary hover:text-chrome-text-primary/70 transition-all hover:bg-chrome-toolbar px-2.5 py-0.5 rounded-full">
          Logout
        </button>
      </div>
    </section>
  );
}
export default DashboardCard;
