import { NavLink, useLocation } from "react-router-dom";

const tasks = [
  { label: "Task 1", to: "/Registertask1" },
  { label: "Task 2", to: "/CRUD" },
  { label: "Task 3", to: "/ProductApi" },
  { label: "Task 4", to: "/Producttask4" },
  { label: "Task 5", to: "/Paginationtask5" },
];

const Task15Nav = () => {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Day 15 tasks"
      className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-emerald-950/10 bg-white/85 p-1.5 shadow-[0_8px_24px_-12px_rgba(6,78,59,0.18)] backdrop-blur-md"
    >
      {tasks.map((task) => {
        const isActive =
          task.to === "/Registertask1"
            ? pathname !== "/CRUD" &&
              pathname !== "/ProductApi" &&
              pathname !== "/Producttask4" &&
              pathname !== "/Paginationtask5"
            : pathname === task.to;

        return (
          <NavLink
            key={task.to}
            to={task.to}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition duration-200 ${
              isActive
                ? "bg-emerald-900 text-white shadow-sm"
                : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-900"
            }`}
          >
            {task.label}
          </NavLink>
        );
      })}
    </nav>
  );
};

export default Task15Nav;
