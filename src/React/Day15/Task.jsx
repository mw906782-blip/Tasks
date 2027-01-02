import { useState } from "react";
import { Eye, EyeOff, Moon, Sun } from "lucide-react";
import Task15Nav from "./Task15Nav";

const Task = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [showpassword, setShowPassword] = useState(false);
  const [darkMode, setdarkMode] = useState(false);
  const [quantity, setQuantity] = useState(5);
  const [marks, setMarks] = useState(75);
  const [editId, setEditId] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(["React", "JavaScript"]);

  const cardClass = darkMode
    ? "flex flex-col justify-between rounded-2xl border border-emerald-500/15 bg-[#131f1b] p-5 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.6)] transition-colors duration-300"
    : "flex flex-col justify-between rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-[0_12px_32px_-16px_rgba(6,78,59,0.16)] transition-colors duration-300";

  const titleClass = darkMode
    ? "text-base font-semibold text-white"
    : "text-base font-semibold text-slate-900";

  const mutedClass = darkMode ? "text-emerald-100/65" : "text-slate-600";

  const secondaryBtnClass = darkMode
    ? "cursor-pointer rounded-xl border border-emerald-500/25 bg-emerald-950/60 px-3.5 py-2 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-900/70"
    : "cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900";

  const primaryBtnClass =
    "cursor-pointer rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-800";

  return (
    <main
      className={`min-h-screen px-4 py-8 transition-colors duration-300 sm:px-6 sm:py-10 ${
        darkMode
          ? "bg-[#0d1512] bg-[radial-gradient(ellipse_at_top,#163026_0%,transparent_58%)] text-slate-100"
          : "bg-[#f3f6f4] bg-[radial-gradient(ellipse_at_top,#d7ece4_0%,transparent_58%)] text-slate-800"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex justify-center">
          <Task15Nav />
        </div>

        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                darkMode ? "text-emerald-400" : "text-emerald-700"
              }`}
            >
              Day 15 · Task 6
            </p>
            <h1
              className={`mt-1 font-serif text-3xl font-semibold tracking-tight sm:text-4xl ${
                darkMode ? "text-white" : "text-slate-900"
              }`}
            >
              Conditional Rendering
            </h1>
            <p className={`mt-1.5 text-sm ${mutedClass}`}>
              Interactive UI states, toggles, and dynamic styling in one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setdarkMode(!darkMode)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-sm transition ${
              darkMode
                ? "border-emerald-400/30 bg-[#131f1b] text-emerald-200 hover:bg-emerald-900/50"
                : "border-emerald-950/10 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-900"
            }`}
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-emerald-800" />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* 1. Login / Logout */}
          <section className={cardClass}>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">
                01 · Auth Toggle
              </span>
              <h2 className={`mt-1.5 ${titleClass}`}>
                {isLogin ? "Welcome User" : "Please Login"}
              </h2>
              <p className={`mt-1 text-xs ${mutedClass}`}>
                {isLogin ? "Your session is active." : "Sign in to access your profile."}
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-emerald-500/10 pt-4">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  isLogin
                    ? "bg-emerald-100 text-emerald-800"
                    : darkMode
                      ? "bg-slate-800 text-slate-300"
                      : "bg-slate-100 text-slate-600"
                }`}
              >
                {isLogin ? "Signed In" : "Signed Out"}
              </span>
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className={primaryBtnClass}
              >
                {isLogin ? "Logout" : "Login"}
              </button>
            </div>
          </section>

          {/* 2. Password Show / Hide with Lucide Eye / EyeOff */}
          <section className={cardClass}>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">
                02 · Password Field
              </span>
              <h2 className={`mt-1.5 ${titleClass}`}>Password Visibility</h2>
              <p className={`mt-1 text-xs ${mutedClass}`}>
                Click the eye icon to reveal or hide input.
              </p>
            </div>
            <div className="relative mt-5">
              <input
                placeholder="Enter password"
                type={showpassword ? "text" : "password"}
                className={`w-full rounded-xl border py-2.5 pl-3.5 pr-11 text-sm outline-none transition ${
                  darkMode
                    ? "border-emerald-500/20 bg-[#0d1512] text-white placeholder:text-emerald-100/35 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20"
                    : "border-slate-200 bg-slate-50/70 text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-500/15"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showpassword)}
                aria-label={showpassword ? "Hide Password" : "Show Password"}
                title={showpassword ? "Hide Password" : "Show Password"}
                className={`absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 transition ${
                  darkMode
                    ? "text-emerald-300 hover:bg-emerald-900/60"
                    : "text-slate-500 hover:bg-emerald-50 hover:text-emerald-800"
                }`}
              >
                {showpassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </section>

          {/* 3. Dark / Light Mode */}
          <section className={cardClass}>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">
                03 · Theme Switch
              </span>
              <h2 className={`mt-1.5 ${titleClass}`}>
                {darkMode ? "Dark Mode" : "Light Mode"}
              </h2>
              <p className={`mt-1 text-xs ${mutedClass}`}>
                Switches the whole page appearance live.
              </p>
            </div>
            <div className="mt-5 border-t border-emerald-500/10 pt-4">
              <button
                type="button"
                onClick={() => setdarkMode(!darkMode)}
                className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                  darkMode
                    ? "bg-amber-300 text-slate-900 hover:bg-amber-200"
                    : "bg-emerald-900 text-white hover:bg-emerald-800"
                }`}
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              </button>
            </div>
          </section>

          {/* 4. Stock Quantity */}
          <section className={cardClass}>
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">
                  04 · Inventory
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    quantity > 0
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {quantity > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>
              <h2 className={`mt-1.5 ${titleClass}`}>Available Quantity</h2>
              <p
                className={`mt-2 text-3xl font-bold tabular-nums ${
                  darkMode ? "text-white" : "text-emerald-950"
                }`}
              >
                {quantity}
              </p>
            </div>
            <div className="mt-4 flex gap-2 border-t border-emerald-500/10 pt-4">
              <button
                type="button"
                onClick={() => setQuantity(quantity > 0 ? quantity - 1 : 0)}
                className={`flex-1 ${secondaryBtnClass}`}
              >
                Reduce
              </button>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className={`flex-1 ${primaryBtnClass}`}
              >
                Add Quantity
              </button>
            </div>
          </section>

          {/* 5. Student Marks */}
          <section className={cardClass}>
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">
                  05 · Grade Check
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    marks >= 35
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {marks >= 35 ? "Pass" : "Fail"}
                </span>
              </div>
              <h2 className={`mt-1.5 ${titleClass}`}>Student Marks: {marks}</h2>
              <div
                className={`mt-3 h-2 w-full overflow-hidden rounded-full ${
                  darkMode ? "bg-emerald-950" : "bg-slate-100"
                }`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    marks >= 35 ? "bg-emerald-600" : "bg-rose-500"
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, marks))}%` }}
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2 border-t border-emerald-500/10 pt-4">
              <button
                type="button"
                onClick={() => setMarks(Math.max(0, marks - 5))}
                className={`flex-1 ${secondaryBtnClass}`}
              >
                Decrease -5
              </button>
              <button
                type="button"
                onClick={() => setMarks(Math.min(100, marks + 5))}
                className={`flex-1 ${primaryBtnClass}`}
              >
                Increase +5
              </button>
            </div>
          </section>

          {/* 6. Dynamic Add / Update Button */}
          <section className={cardClass}>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">
                06 · Action Mode
              </span>
              <h2 className={`mt-1.5 ${titleClass}`}>Dynamic Add / Update</h2>
              <p className={`mt-1.5 text-sm ${mutedClass}`}>
                {editId ? "You are updating an existing entry." : "You are adding new data."}
              </p>
            </div>
            <div className="mt-5 border-t border-emerald-500/10 pt-4">
              <button
                type="button"
                onClick={() => setEditId(!editId)}
                className={`w-full cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition ${
                  editId
                    ? "bg-amber-600 hover:bg-amber-500"
                    : "bg-emerald-900 hover:bg-emerald-800"
                }`}
              >
                {editId ? "Update" : "Add"}
              </button>
            </div>
          </section>

          {/* 7. User Status */}
          <section className={cardClass}>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">
                07 · Account Flag
              </span>
              <h2 className={`mt-1.5 ${titleClass}`}>User Status</h2>
              <div className="mt-3 flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    isActive ? "bg-emerald-500" : "bg-rose-400"
                  }`}
                />
                <span className={`text-sm font-semibold ${titleClass}`}>
                  {isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
            <div className="mt-5 border-t border-emerald-500/10 pt-4">
              <button
                type="button"
                onClick={() => setIsActive(!isActive)}
                className={`w-full ${primaryBtnClass}`}
              >
                {isActive ? "Deactivate User" : "Activate User"}
              </button>
            </div>
          </section>

          {/* 8. Data Status */}
          <section className={cardClass}>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">
                08 · Async State
              </span>
              <h2 className={`mt-1.5 ${titleClass}`}>Data Status</h2>

              <div className="mt-3 min-h-14">
                {loading ? (
                  <p className="inline-flex items-center gap-2 text-sm font-medium text-amber-600">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                    Loading...
                  </p>
                ) : data.length === 0 ? (
                  <p className={`text-sm ${mutedClass}`}>No Data Found</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {data.map((e, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800"
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-emerald-500/10 pt-4">
              <button
                type="button"
                onClick={() => setLoading(!loading)}
                className={secondaryBtnClass}
              >
                Toggle Loading
              </button>
              <button
                type="button"
                onClick={() => setData([])}
                className="cursor-pointer rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
              >
                Remove Data
              </button>
              <button
                type="button"
                onClick={() => setData(["React", "JavaScript"])}
                className={primaryBtnClass}
              >
                Add Data
              </button>
            </div>
          </section>

          {/* 9. Conditional Styling */}
          <section className={cardClass}>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600">
                09 · Dynamic Styles
              </span>
              <h2 className={`mt-1.5 ${titleClass}`}>Conditional Styling</h2>
              <div
                className={`mt-3 rounded-xl border px-3.5 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-rose-200 bg-rose-50 text-rose-700"
                }`}
              >
                {isActive ? "User is Active" : "User is Inactive"}
              </div>
            </div>
            <div className="mt-5 border-t border-emerald-500/10 pt-4">
              <button
                type="button"
                onClick={() => setIsActive(!isActive)}
                className={`w-full ${primaryBtnClass}`}
              >
                Change Status
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Task;
