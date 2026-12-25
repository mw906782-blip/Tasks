import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Day11login = () => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    userEmail: "",
    userPassword: "",
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setLoginData((currentData) => ({
      ...currentData,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const users = Array.isArray(savedUsers)
      ? savedUsers
      : savedUsers
        ? [savedUsers]
        : [];
    const user = users.find(
      (savedUser) =>
        savedUser?.userEmail === loginData.userEmail &&
        savedUser?.userPassword === loginData.userPassword,
    );

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      navigate("/Day11dash");
    } else {
      setError("Invalid email or password.");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-indigo-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-4 py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-50/80 blur-3xl"
      />

      <section
        aria-labelledby="login-title"
        className="relative w-full max-w-sm rounded-3xl border border-indigo-200 bg-white p-6 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.28)] sm:p-8"
      >
        <header className="mb-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
            Welcome back
          </p>
          <h1 id="login-title" className="text-3xl font-bold tracking-tight text-slate-900">
            Sign in
          </h1>
          <p className="mt-2 text-sm text-slate-500">Enter your details to continue.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              name="userEmail"
              autoComplete="email"
              placeholder="you@example.com"
              required
              onChange={handleChange}
              value={loginData.userEmail}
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
              name="userPassword"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              onChange={handleChange}
              value={loginData.userPassword}
              className={inputClass}
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
          >
            Login
          </button>
        </form>
      </section>
    </main>
  );
};

export default Day11login;
