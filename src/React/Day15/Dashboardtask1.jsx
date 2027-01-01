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
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-stone-100 px-4 py-10 text-slate-800">
        <Task15Nav />
        <section className="w-full max-w-lg rounded-lg border border-stone-200 bg-white px-6 py-10 text-center shadow-sm sm:px-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Private area</p>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-slate-900">Please sign in</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Sign in to view your account dashboard.</p>
          <button
            onClick={() => navigate("/Logintask1")}
            className="mt-7 rounded-md bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
          >
            Go to sign in
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-10 text-slate-800 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex justify-center"><Task15Nav /></div>
        <header className="mb-8 flex items-center justify-between border-b border-stone-300 pb-4">
          <p className="font-serif text-lg font-semibold tracking-tight text-slate-900">My account</p>
          <button
            onClick={handleLogout}
            className="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-500 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
          >
            Sign out
          </button>
        </header>

        <section className="rounded-lg border border-stone-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Account overview</p>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-slate-900">
            Welcome, {loggedData.UserName}!
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">You are successfully signed in.</p>

          <div className="mt-8 border-t border-stone-200 pt-6">
            <h2 className="text-sm font-semibold text-slate-900">Account details</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Name</dt>
                <dd className="mt-1 text-sm text-slate-800">{loggedData.UserName}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Email address</dt>
                <dd className="mt-1 break-all text-sm text-slate-800">{loggedData.UserEmail}</dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Dashboardtask1;
