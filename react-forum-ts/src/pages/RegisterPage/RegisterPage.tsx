import { useRef, useState } from "react";
import "./RegisterPage.css";
import axios from "axios";
import { Link, Navigate } from "react-router";
import toast from "react-hot-toast";
import User from "../../icons/User";
import KeyRound from "../../icons/KeyRound";
import Ticket from "../../icons/Ticket";

function RegisterPage() {
  const [login, setLogin] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  switch (login) {
    case true:
      return <Navigate to={"/login"} replace={true}></Navigate>;
  }

  return (
    <>
      <title>Register</title>
      <section className="w-screen h-dvh flex items-center justify-center">
        <form
          ref={formRef}
          className="flex items-center justify-center gap-y-4 flex-col "
        >
          <div className="sm:w-86 w-78 ring-2 ring-[#292a2d] has-focus:ring-[#8ab4f8] has-focus:ring-3 transition-all rounded-md text-[#e8eaed] flex items-center">
            <label htmlFor="username" className="mr-1.5">
              <User></User>
            </label>
            <input
              required={true}
              type="text"
              name="username"
              id="username"
              className="focus:outline-0 py-2 pl-1 w-full"
              placeholder="username"
            />
          </div>
          <div className="sm:w-86 w-78 ring-2 ring-[#292a2d] has-focus:ring-[#8ab4f8] has-focus:ring-3 transition-all rounded-md text-[#e8eaed] flex items-center">
            <label htmlFor="password" className="mr-1.5">
              <KeyRound></KeyRound>
            </label>
            <input
              required={true}
              type="password"
              name="password"
              id="password"
              className="focus:outline-0 py-2 pl-1 w-full"
              placeholder="password"
            />
          </div>
          <div className="sm:w-86 w-78 ring-2 ring-[#292a2d] has-focus:ring-[#8ab4f8] has-focus:ring-3 transition-all rounded-md text-[#e8eaed] flex items-center">
            <label htmlFor="ticket" className="mr-1.5">
              <Ticket></Ticket>
            </label>
            <input
              required={true}
              type="text"
              name="ticket"
              id="ticket"
              className="focus:outline-0 py-2 pl-1 w-full"
              placeholder="invite code"
            />
          </div>
          <h2 className="text-[#9aa0a6] -my-0.5">
            Already SignedUp?{" "}
            <Link
              to={"/login"}
              className="text-[#8ab4f8] hover:underline transition-all"
            >
              Login
            </Link>
          </h2>

          <button
            type="submit"
            className="bg-[#8ab4f8] px-6 py-2.5 rounded-md hover:scale-105 active:scale-105 transition-transform mt-2.5 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              const formdata = new FormData(formRef.current as HTMLFormElement);
              const data = Object.fromEntries(formdata);
              const api = axios.create({ baseURL: "http://localhost:3000" });
              api
                .post("/users/signup", data)
                .then((res) => {
                  toast.success(res.data.message);
                  setLogin(true);
                })
                .catch((err) => {
                  toast.error(err.response.data.message);
                });
            }}
          >
            Create Account
          </button>
        </form>
      </section>
    </>
  );
}
export default RegisterPage;
