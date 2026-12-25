import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Day11task3 = () => {
  const navigate = useNavigate();
  const data = [
    { userName: "mahesh", userEmail: "mw906782@gmail.com", userPassword: "123456" },
     { userName: "Sam", userEmail: "ms906782@gmail.com", userPassword: "678910" },
  ];

  const [userData, setUserData] = useState({ userEmail: "", userPassword: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setUserData({ ...userData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    const found = data.find(
      (user) =>
        user.userEmail === userData.userEmail &&
        user.userPassword === userData.userPassword,
    );

    if (found) {
      navigate("/Dashboard");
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
        <div className="mb-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
            Welcome back
          </p>
          <h1 id="login-title" className="text-3xl font-bold tracking-tight text-slate-900">
            Sign in
          </h1>
          <p className="mt-2 text-sm text-slate-500">mw906782@gmail.com    123456</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              name="userEmail"
              autoComplete="email"
              required
              onChange={handleChange}
              value={userData.userEmail}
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
              placeholder="Enter your password"
              name="userPassword"
              autoComplete="current-password"
              required
              onChange={handleChange}
              value={userData.userPassword}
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

export default Day11task3;
