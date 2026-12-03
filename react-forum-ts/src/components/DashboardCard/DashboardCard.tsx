import "./DashboardCard.css";
import Placeholder from "../../assets/placeholder.webp";
import { useEffect, useRef } from "react";
import axios from "axios";
import { useState } from "react";

import Cookies from "js-cookie";
import toast from "react-hot-toast";
type User = {
  username: string;
  id: number;
};
type Data = {
  ok: boolean;
  message?: string;
};

function DashboardCard({
  setStep,
}: {
  setStep: React.Dispatch<React.SetStateAction<number>>;
}) {
  const [data, setData] = useState<User>({ username: "", id: 0 });
  const formRef = useRef<HTMLFormElement>(null);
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
      className="flex flex-nowrap items-center justify-around flex-row sm:flex-col sm:gap-x-0 sm:gap-y-2 gap-x-1.5 bg-chrome-surface rounded-sm shadow-xs shadow-black/40 px-1.5 sm:px-5 py-2 sm:py-2 
box-border sm:box-content w-full max-w-md sm:max-w-none sm:w-36 sm:h-80 z-10 sm:mx-0 mx-2 sm:animate-slide-from-center"
    >
      <form
        className="w-auto sm:w-full shrink-0"
        encType="multipart/form-data"
        ref={formRef}
      >
        <input
          onChange={() => {
            const api = axios.create({
              baseURL: "http://localhost:3000/users",
            });
            const form = new FormData(formRef.current as HTMLFormElement);
            api
              .put<Data>("/upload", form, { withCredentials: true })
              .then(() => {
                toast.success("Profile Changed");
              })
              .catch((res) => {
                toast.error(res.response.data.message);
              });
          }}
          accept=".jpg, .jpeg, .png, .webp"
          type="file"
          name="pfp"
          id="pfp"
          className="focus:outline-0 py-2 pl-1 file:bg-lime-600 file:mr-20 file:rounded-full file:px-3 file:py-1.5 sr-only"
        />{" "}
        <label htmlFor="pfp" className="block w-fit sm:w-full cursor-pointer">
          <img
            src={Placeholder}
            width="100"
            height="100"
            className="outline-1 outline-chrome-link rounded-full sm:mx-auto mr-2 size-7 sm:size-25 object-cover"
          ></img>
        </label>
      </form>

      <h1 className="text-chrome-text-primary text-[12px] sm:text-xl font-semibold truncate min-w-0 max-w-14 sm:max-w-none">
        {data.username ? data.username : "NaN"}
      </h1>
      <h2 className="text-chrome-text-secondary text-[10px] sm:text-sm font-mono whitespace-nowrap sm:whitespace-normal shrink-0">
        UID: {data.id ? data.id : "NaN"}
      </h2>
      <button
        className="cursor-pointer text-chrome-text-primary text-[10px] sm:text-base hover:text-chrome-text-primary/70 transition-all hover:bg-chrome-toolbar px-1 sm:px-2.5 py-0.5 rounded-full hover:shadow-xs hover:shadow-slate-500/20 whitespace-nowrap sm:whitespace-normal shrink-0"
        id="1"
      >
        User Settings
      </button>
      <button
        className="cursor-pointer text-chrome-text-primary text-[10px] sm:text-base hover:text-chrome-text-primary/70 transition-all hover:bg-chrome-toolbar px-1 sm:px-2.5 py-0.5 rounded-full hover:shadow-xs hover:shadow-slate-500/20 whitespace-nowrap sm:whitespace-normal shrink-0"
        id="2"
      >
        General Settings
      </button>
      <button
        className="cursor-pointer text-chrome-text-primary text-[10px] sm:text-base hover:text-chrome-text-primary/70 transition-all hover:bg-chrome-toolbar px-1 sm:px-2.5 py-0.5 rounded-full hover:shadow-xs hover:shadow-slate-500/20 whitespace-nowrap sm:whitespace-normal shrink-0"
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
