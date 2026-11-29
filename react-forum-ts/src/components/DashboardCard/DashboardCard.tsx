import "./DashboardCard.css";
import Placeholder from "../../assets/placeholder.webp";
import { useEffect } from "react";
import axios from "axios";
type User = {
  username: string;
  id: number;
};
import { useState } from "react";

import Cookies from "js-cookie";
function DashboardCard({
  setStep,
}: {
  setStep: React.Dispatch<React.SetStateAction<number>>;
}) {
  const [data, setData] = useState<User>({ username: "", id: 0 });
  useEffect(() => {
    const api = axios.create({
      baseURL: "http://localhost:3000",
      withCredentials: true,
    });
    api
      .get("/dashboard", {
        headers: { Authorization: `Bearer ${Cookies.get("token")}` },
      })
      .then((res) => {
        setData(res.data);
      });
  }, []);
  return (
    <div
      onClick={(e) => {
        if (!(e.target instanceof HTMLElement)) return;
        const id = +e.target.id;

        if (typeof id == "number" && id) {
          setStep(id);
        }
      }}
      className="flex items-center justify-center flex-col gap-y-2 bg-chrome-surface rounded sm shadow-xs shadow-black/40 px-5 py-2 
box-content w-36 h-80"
    >
      <img
        src={Placeholder}
        width="100"
        height="100"
        className="outline-1 outline-chrome-link rounded-full"
      ></img>
      <h1 className="text-chrome-text-primary text-xl font-semibold">
        {data.username ? data.username : "NaN"}
      </h1>
      <h2 className="text-chrome-text-secondary text-sm font-mono">
        UID: {data.id ? data.id : "NaN"}
      </h2>
      <button
        className="cursor-pointer text-chrome-text-primary hover:text-chrome-text-primary/70 transition-all hover:bg-chrome-toolbar px-2.5 py-0.5 rounded-full hover:shadow-xs hover:shadow-slate-500/20 "
        id="1"
      >
        User Settings
      </button>
      <button
        className="cursor-pointer text-chrome-text-primary hover:text-chrome-text-primary/70 transition-all hover:bg-chrome-toolbar px-2.5 py-0.5 rounded-full hover:shadow-xs hover:shadow-slate-500/20"
        id="2"
      >
        General Settings
      </button>
      <button
        className="cursor-pointer text-chrome-text-primary hover:text-chrome-text-primary/70 transition-all hover:bg-chrome-toolbar px-2.5 py-0.5 rounded-full hover:shadow-xs hover:shadow-slate-500/20"
        onClick={() => {
          axios
            .delete("http://localhost:3000/users/logout", {
              withCredentials: true,
            })
            .finally(() => {
              Cookies.remove("token");
              window.location.reload();
            });
        }}
      >
        Logout
      </button>
    </div>
  );
}
export default DashboardCard;
