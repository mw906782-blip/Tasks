const Dashboard = () => {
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
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
            Signed in
          </span>
        </header>

        <section
          aria-labelledby="dashboard-welcome"
          className="rounded-3xl border border-indigo-200 bg-white p-6 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.25)] sm:p-9"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6"
              >
                <path
                  d="m5 12 4 4L19 6"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div>
              <h2
                id="dashboard-welcome"
                className="text-2xl font-bold tracking-tight text-slate-900"
              >
                You’re signed in
              </h2>
              <p className="mt-2 max-w-xl leading-7 text-slate-600">
                Login was successful. Your dashboard is ready.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Dashboard;
