import { useRef } from "react";
import axios from "axios";
import "./UserSettings.css";
import Cookie from "js-cookie";
import toast from "react-hot-toast";
function UserSettings({ step: _step }: { step: number }) {
  const formRef = useRef<HTMLFormElement>(null);
  return (
    <>
      <h1 className="text-chrome-text-primary text-2xl animate-fade font-bold mb-8">
        Change Account Info
      </h1>
      <form
        encType="multipart/form-data"
        method="POST"
        ref={formRef}
        className="animate-fade flex items-center flex-col gap-y-3"
      >
        <div className="sm:w-73 w-65 ring-2 ring-chrome-surface has-focus:ring-[#8ab4f8] has-focus:ring-3 transition-all rounded-md text-[#e8eaed] flex items-center">
          <input
            type="text"
            name="username"
            id="username"
            className="focus:outline-0 py-2 pl-1 w-full"
            placeholder="username"
          />
        </div>
        <div className="sm:w-73 w-65 ring-2 ring-chrome-surface has-focus:ring-[#8ab4f8] has-focus:ring-3 transition-all rounded-md text-[#e8eaed] flex items-center">
          <input
            type="password"
            name="password"
            id="password"
            className="focus:outline-0 py-2 pl-1 w-full"
            placeholder="old password"
          />
        </div>
        <div className="sm:w-73 w-65 ring-2 ring-chrome-surface has-focus:ring-[#8ab4f8] has-focus:ring-3 transition-all rounded-md text-[#e8eaed] flex items-center">
          <input
            type="password"
            name="newPassword"
            id="newPassword"
            className="focus:outline-0 py-2 pl-1 w-full"
            placeholder="new password"
          />
        </div>
        <div className="sm:w-70 w-65 ring-1 rounded-full text-[#e8eaed]">
          <input
            accept=".jpg, .jpeg, .png, .webp"
            type="file"
            name="avatar"
            id="avatar"
            className="focus:outline-0 py-2 pl-1 w-full file:bg-lime-600 file:mr-20 file:rounded-full file:px-3 file:py-1.5"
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
          className="bg-chrome-link text-mauve-800 rounded-md px-10 py-2 hover:bg-chrome-link/80 transition-all mt-6 border border-slate-500/80 cursor-pointer"
        >
          Change
        </button>
      </form>
    </>
  );
}
export default UserSettings;
