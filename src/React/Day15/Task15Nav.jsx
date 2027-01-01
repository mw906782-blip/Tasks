import { NavLink, useLocation } from "react-router-dom";

const tasks = [
  { label: "Task 1", to: "/Registertask1" },
  { label: "Task 2", to: "/CRUD" },
  { label: "Task 3", to: "/ProductApi" },
];

const Task15Nav = () => {
  const { pathname } = useLocation();

  return <nav aria-label="Day 15 tasks" className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white/90 p-2 shadow-sm">
    {tasks.map((task) => (
      <NavLink
        key={task.to}
        to={task.to}
        className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
          (task.to === "/Registertask1"
            ? pathname !== "/CRUD" && pathname !== "/ProductApi"
            : pathname === task.to)
            ? "border-amber-300 bg-amber-100 text-slate-900 shadow-sm"
            : "border-stone-200 bg-stone-50 text-slate-700 hover:border-stone-300 hover:bg-stone-100"
        }`}
      >
        {task.label}
      </NavLink>
    ))}
  </nav>
};

export default Task15Nav;
