import { useRef } from "react";
import axios from "axios";
import "./UserSettings.css";
import Cookie from "js-cookie";
import toast from "react-hot-toast";

function UserSettings({ step: _step }: { step: number }) {
  const formRef = useRef<HTMLFormElement>(null);
  return (
    <div className="w-full sm:w-auto flex flex-col items-center sm:block">
      <h1 className="text-chrome-text-primary text-lg sm:text-2xl font-bold mb-4 sm:mb-8 text-center sm:text-left">
        Change Account Info
      </h1>
      <form
        encType="multipart/form-data"
        method="POST"
        ref={formRef}
        className="animate-fade flex items-center flex-col gap-y-2.5 sm:gap-y-3 w-full sm:w-auto"
      >
        <div className="w-full max-w-65 sm:max-w-none sm:w-73 ring-2 ring-chrome-surface has-focus:ring-[#8ab4f8] has-focus:ring-3 transition-all rounded-md text-[#e8eaed] flex items-center">
          <input
            type="text"
            name="username"
            id="username"
            className="focus:outline-0 py-1.5 sm:py-2 px-2 sm:px-0 sm:pl-1 w-full text-sm sm:text-base"
            placeholder="username"
          />
        </div>
        <div className="w-full max-w-65 sm:max-w-none sm:w-73 ring-2 ring-chrome-surface has-focus:ring-[#8ab4f8] has-focus:ring-3 transition-all rounded-md text-[#e8eaed] flex items-center">
          <input
            type="password"
            name="password"
            id="password"
            className="focus:outline-0 py-1.5 sm:py-2 px-2 sm:px-0 sm:pl-1 w-full text-sm sm:text-base"
            placeholder="old password"
          />
        </div>
        <div className="w-full max-w-65 sm:max-w-none sm:w-73 ring-2 ring-chrome-surface has-focus:ring-[#8ab4f8] has-focus:ring-3 transition-all rounded-md text-[#e8eaed] flex items-center">
          <input
            type="password"
            name="newPassword"
            id="newPassword"
            className="focus:outline-0 py-1.5 sm:py-2 px-2 sm:px-0 sm:pl-1 w-full text-sm sm:text-base"
            placeholder="new password"
          />
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            const form = new FormData(formRef.current as HTMLFormElement);

            const data = Object.fromEntries(form);

            const api = axios.create({
              baseURL: "http://localhost:3000",
              withCredentials: true,
            });
            api
              .put("/users/update", form, {
                headers: { Authorization: `Bearer ${Cookie.get("token")}` },
              })
              .then((res) => {
                if (res.status === 200) {
                  Cookie.remove("token");
                  Cookie.set("token", res.data, { expires: 7 });
                  toast.success("Info updated");
                  setTimeout(() => {
                    window.location.reload();
                  }, 3000);
                } else if (res.status === 201) {
                  toast.success(res.data.message);
                } else {
                  const { message } = res.data;
                  toast.error(message);
                }
              })
              .catch((res) => {
                toast.error(res.response.data.message);
              });
          }}
          type="submit"
          className="bg-chrome-link text-mauve-800 rounded-md px-8 sm:px-10 py-1.5 sm:py-2 text-sm sm:text-base hover:bg-chrome-link/80 transition-all mt-4 sm:mt-6 border border-slate-500/80 cursor-pointer"
        >
          Change
        </button>
      </form>
    </div>
  );
}
export default UserSettings;
