import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Day11task5 = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    userName: "",
    userEmail: "",
    userPassword: "",
  });

  const handleChange = (event) => {
    setUserData((currentData) => ({
      ...currentData,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const users = Array.isArray(savedUsers)
      ? savedUsers
      : savedUsers
        ? [savedUsers]
        : [];

    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));
    navigate("/Day11login");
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
        aria-labelledby="register-title"
        className="relative w-full max-w-sm rounded-3xl border border-indigo-200 bg-white p-6 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.28)] sm:p-8"
      >
        <header className="mb-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
            Get started
          </p>
          <h1 id="register-title" className="text-3xl font-bold tracking-tight text-slate-900">
            Create account
          </h1>
          <p className="mt-2 text-sm text-slate-500">Enter your details to register.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="register-name" className="mb-1.5 block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              id="register-name"
              type="text"
              name="userName"
              autoComplete="name"
              placeholder="Your name"
              required
              onChange={handleChange}
              value={userData.userName}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="register-email" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="register-email"
              type="email"
              name="userEmail"
              autoComplete="email"
              placeholder="you@example.com"
              required
              onChange={handleChange}
              value={userData.userEmail}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="register-password" className="mb-1.5 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="register-password"
              type="password"
              name="userPassword"
              autoComplete="new-password"
              placeholder="Create a password"
              required
              onChange={handleChange}
              value={userData.userPassword}
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
          >
            Register
          </button>
        </form>
      </section>
    </main>
  );
};

export default Day11task5;
