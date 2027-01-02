import { useNavigate } from "react-router-dom";
import Task15Nav from "./Task15Nav";

const Dashboardtask1 = () => {
  const navigate = useNavigate();
  const loggedData = JSON.parse(localStorage.getItem("LoggedInUser") || "null");

  const handleLogout = () => {
    localStorage.removeItem("LoggedInUser");
    navigate("/Logintask1");
  };

  if (!loggedData) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#f3f6f4] bg-[radial-gradient(ellipse_at_top,#d7ece4_0%,transparent_58%)] px-4 py-10 text-slate-800">
        <Task15Nav />
        <section className="w-full max-w-lg rounded-2xl border border-emerald-950/10 bg-white px-6 py-10 text-center shadow-[0_14px_40px_-18px_rgba(6,78,59,0.2)] sm:px-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Private area
          </p>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-slate-900">
            Please sign in
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Sign in to view your account dashboard.
          </p>
          <button
            onClick={() => navigate("/Logintask1")}
            className="mt-7 cursor-pointer rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-500/25"
          >
            Go to sign in
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f3f6f4] bg-[radial-gradient(ellipse_at_top,#d7ece4_0%,transparent_58%)] px-4 py-10 text-slate-800 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-7 flex justify-center">
          <Task15Nav />
        </div>
        <header className="mb-6 flex items-center justify-between border-b border-emerald-950/10 pb-4">
          <p className="font-serif text-lg font-semibold tracking-tight text-slate-900">
            My account
          </p>
          <button
            onClick={handleLogout}
            className="cursor-pointer rounded-xl border border-emerald-950/15 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-emerald-700 hover:text-emerald-900"
          >
            Sign out
          </button>
        </header>

        <section className="overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-[0_14px_40px_-18px_rgba(6,78,59,0.2)]">
          <div className="bg-emerald-900 px-6 py-8 text-white sm:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
              Account overview
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight">
              Welcome, {loggedData.UserName}!
            </h1>
            <p className="mt-1.5 text-sm text-emerald-100/85">
              You are successfully signed in.
            </p>
          </div>

          <div className="px-6 py-7 sm:px-10">
            <h2 className="text-sm font-semibold text-slate-900">
              Account details
            </h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <dt className="text-xs font-medium uppercase tracking-wide text-emerald-700">
                  Name
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">
                  {loggedData.UserName}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <dt className="text-xs font-medium uppercase tracking-wide text-emerald-700">
                  Email address
                </dt>
                <dd className="mt-1 break-all text-sm font-medium text-slate-900">
                  {loggedData.UserEmail}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Dashboardtask1;
