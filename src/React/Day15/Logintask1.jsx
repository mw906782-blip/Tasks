import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Task15Nav from "./Task15Nav";

const Logintask1 = () => {
  const [users, setUsers] = useState({ UserEmail: "", UserPassword: "" });
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setUsers({ ...users, [e.target.name]: e.target.value });
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { UserEmail, UserPassword } = users;
    if (!UserEmail.trim() || !UserPassword) {
      setMessage("Enter your email and password to continue.");
      return;
    }
    const data = JSON.parse(localStorage.getItem("users") || "[]");
    const loggedUser = data.find((user) =>
      user.UserEmail === UserEmail.trim().toLowerCase() && user.UserPassword === UserPassword,
    );
    if (!loggedUser) {
      setMessage("Invalid email or password.");
      return;
    }
    localStorage.setItem("LoggedInUser", JSON.stringify({
      UserName: loggedUser.UserName,
      UserEmail: loggedUser.UserEmail,
    }));
    navigate("/Dashboardtask1");
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-500/15";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#f3f6f4] bg-[radial-gradient(ellipse_at_top,#d7ece4_0%,transparent_58%)] px-4 py-10 text-slate-800">
      <Task15Nav />
      <section className="w-full max-w-md rounded-2xl border border-emerald-950/10 bg-white px-6 py-8 shadow-[0_14px_40px_-18px_rgba(6,78,59,0.2)] sm:px-10 sm:py-10">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
          Welcome back
        </p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-slate-900">
          Sign in
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Enter your details to continue to your account.
        </p>

        <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              onChange={handleChange}
              name="UserEmail"
              value={users.UserEmail}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              onChange={handleChange}
              name="UserPassword"
              value={users.UserPassword}
              placeholder="Your password"
              className={inputClass}
            />
          </div>
          {message && (
            <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {message}
            </p>
          )}
          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-500/25"
          >
            Sign in
          </button>
        </form>

        <p className="mt-7 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
          New here?{" "}
          <Link
            className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 transition hover:text-emerald-950"
            to="/Registertask1"
          >
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
};

export default Logintask1;
