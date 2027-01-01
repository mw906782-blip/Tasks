import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Task15Nav from "./Task15Nav";

const Registertask1 = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState({
    UserName: "",
    UserEmail: "",
    UserPassword: "",
    UserConfirmPassword: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setUsers({ ...users, [e.target.name]: e.target.value });
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { UserName, UserEmail, UserPassword, UserConfirmPassword } = users;
    if (!UserName.trim() || !UserEmail.trim() || !UserPassword || !UserConfirmPassword) {
      setMessage("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(UserEmail.trim())) {
      setMessage("Please enter a valid email address.");
      return;
    }
    if (UserPassword.length < 6) {
      setMessage("Your password must be at least 6 characters.");
      return;
    }
    if (UserPassword !== UserConfirmPassword) {
      setMessage("Those passwords don’t match.");
      return;
    }

    const data = JSON.parse(localStorage.getItem("users") || "[]");
    const normalizedEmail = UserEmail.trim().toLowerCase();
    if (data.some((user) => user.UserEmail?.trim().toLowerCase() === normalizedEmail)) {
      setMessage("That email is already registered. Try signing in.");
      return;
    }
    localStorage.setItem("users", JSON.stringify([
      ...data,
      { UserName: UserName.trim(), UserEmail: normalizedEmail, UserPassword },
    ]));
    navigate("/Logintask1");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-stone-100 px-4 py-10 text-slate-800">
      <Task15Nav />
      <section className="w-full max-w-md rounded-lg border border-stone-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Create an account</p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-slate-900">Join us</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">A few details are all you need to get started.</p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="register-name" className="mb-1.5 block text-sm font-medium text-slate-700">Your name</label>
            <input
              id="register-name"
              type="text"
              autoComplete="name"
              onChange={handleChange}
              name="UserName"
              value={users.UserName}
              placeholder="Jane Smith"
              className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            />
          </div>
          <div>
            <label htmlFor="register-email" className="mb-1.5 block text-sm font-medium text-slate-700">Email address</label>
            <input
              id="register-email"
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
            <label htmlFor="register-password" className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
            <input
              id="register-password"
              type="password"
              autoComplete="new-password"
              onChange={handleChange}
              name="UserPassword"
              value={users.UserPassword}
              placeholder="At least 6 characters"
              className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            />
          </div>
          <div>
            <label htmlFor="register-confirm-password" className="mb-1.5 block text-sm font-medium text-slate-700">Confirm password</label>
            <input
              id="register-confirm-password"
              type="password"
              autoComplete="new-password"
              onChange={handleChange}
              name="UserConfirmPassword"
              value={users.UserConfirmPassword}
              placeholder="Re-enter your password"
              className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            />
          </div>
          {message && <p role="alert" className="text-sm leading-5 text-rose-700">{message}</p>}
          <button
            type="submit"
            className="w-full rounded-md bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
          >
            Create account
          </button>
        </form>

        <p className="mt-7 border-t border-stone-200 pt-5 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link className="font-semibold text-slate-800 underline decoration-stone-400 underline-offset-4 hover:text-amber-700" to="/Logintask1">Sign in</Link>
        </p>
      </section>
    </main>
  );
};

export default Registertask1;
