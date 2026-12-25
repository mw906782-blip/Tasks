import { useState } from "react";

const Dashboarde = () => {
  const [userData] = useState(() => {
    const savedUser = localStorage.getItem("users");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <main className="relative min-h-screen overflow-hidden bg-white px-4 py-10 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-indigo-50/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Account
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              Dashboard
            </h1>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
            Registration complete
          </span>
        </header>

        <section
          aria-labelledby="dashboard-welcome"
          className="rounded-3xl border border-indigo-200 bg-white p-6 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.25)] sm:p-9"
        >
          {userData ? (
            <>
              <div className="mb-7">
                <h2
                  id="dashboard-welcome"
                  className="text-2xl font-bold tracking-tight text-slate-900"
                >
                  Welcome, {userData.userName}!
                </h2>
                <p className="mt-2 text-slate-600">
                  Your account details are ready below.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">Full name</p>
                  <p className="mt-2 break-words font-semibold text-slate-900">
                    {userData.userName}
                  </p>
                </article>
                <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">Email address</p>
                  <p className="mt-2 break-words font-semibold text-slate-900">
                    {userData.userEmail}
                  </p>
                </article>
              </div>
            </>
          ) : (
            <p className="text-slate-600">No registration details found. Please register first.</p>
          )}
        </section>
      </div>
    </main>
  );
};

export default Dashboarde;
