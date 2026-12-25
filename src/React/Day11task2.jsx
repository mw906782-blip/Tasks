import { useState } from "react";

const Day11task2 = () => {
  const [userData, setUserData] = useState({
    userName: "",
    userEmail: "",
    userPassword: "",
  });

  const handleChange = (event) => {
    setUserData({ ...userData, [event.target.name]: event.target.value });
  };

  const inputClass =
    "w-full rounded-lg border border-indigo-200 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

  return (
    <main className="relative min-h-screen overflow-hidden bg-white px-4 py-8 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-50/70 blur-3xl"
      />

      <section
        aria-labelledby="account-details-title"
        className="relative mx-auto max-w-xs rounded-2xl border border-indigo-200 bg-white p-4 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.25)] sm:p-5"
      >
        <h1
          id="account-details-title"
          className="mb-5 text-xl font-bold tracking-tight text-slate-900"
        >
          Account details
        </h1>

        <div className="space-y-4">
          <div>
            <label htmlFor="userName" className="mb-1.5 block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              id="userName"
              type="text"
              name="userName"
              autoComplete="name"
              onChange={handleChange}
              value={userData.userName}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="userEmail" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="userEmail"
              type="email"
              name="userEmail"
              autoComplete="email"
              onChange={handleChange}
              value={userData.userEmail}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="userPassword"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="userPassword"
              type="password"
              name="userPassword"
              autoComplete="new-password"
              onChange={handleChange}
              value={userData.userPassword}
              className={inputClass}
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Day11task2;
