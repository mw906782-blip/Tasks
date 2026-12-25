import { useState } from "react";

const Day11dash = () => {
  const [user] = useState(() => {
    const savedUser = localStorage.getItem("loggedInUser");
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
          {user && (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
              Signed in
            </span>
          )}
        </header>

        <section
          aria-labelledby="dashboard-title"
          className="rounded-3xl border border-indigo-200 bg-white p-6 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.25)] sm:p-9"
        >
          {user ? (
            <>
              <div className="mb-7 flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white"
                >
                  {user.userName?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <div>
                  <p className="text-sm font-medium text-indigo-600">Welcome</p>
                  <h2
                    id="dashboard-title"
                    className="text-2xl font-bold tracking-tight text-slate-900"
                  >
                    {user.userName}
                  </h2>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">Full name</p>
                  <p className="mt-2 break-words font-semibold text-slate-900">
                    {user.userName}
                  </p>
                </article>
                <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">Email address</p>
                  <p className="mt-2 break-words font-semibold text-slate-900">
                    {user.userEmail}
                  </p>
                </article>
              </div>
            </>
          ) : (
            <div>
              <h2 id="dashboard-title" className="text-xl font-semibold text-slate-900">
                No active session
              </h2>
              <p className="mt-2 text-slate-600">
                Sign in to view your account details.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Day11dash;
