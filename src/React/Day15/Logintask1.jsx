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

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-stone-100 px-4 py-10 text-slate-800">
      <Task15Nav />
      <section className="w-full max-w-md rounded-lg border border-stone-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Welcome back</p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-slate-900">Sign in</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Enter your details to continue to your account.</p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-slate-700">Email address</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              onChange={handleChange}
              name="UserEmail"
              value={users.UserEmail}
              placeholder="you@example.com"
              className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            />
          </div>
          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              onChange={handleChange}
              name="UserPassword"
              value={users.UserPassword}
              placeholder="Your password"
              className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            />
          </div>
          {message && <p role="alert" className="text-sm leading-5 text-rose-700">{message}</p>}
          <button
            type="submit"
            className="w-full rounded-md bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
          >
            Sign in
          </button>
        </form>

        <p className="mt-7 border-t border-stone-200 pt-5 text-center text-sm text-slate-600">
          New here?{" "}
          <Link className="font-semibold text-slate-800 underline decoration-stone-400 underline-offset-4 hover:text-amber-700" to="/Registertask1">Create an account</Link>
        </p>
      </section>
    </main>
  );
};

export default Logintask1;
