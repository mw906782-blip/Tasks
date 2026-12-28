import { useState } from "react";
import Day11task2 from "./Day11task2";
import Day11task3 from "./Day11task3";
import Day11task4 from "./Day11task4";
import Day11task5 from "./day11task5";

const Task1 = () => {
  const [userData, setUserData] = useState({
    username: "",
    useremail: "",
    userpassword: "",
  });

  const handleChange = (event) => {
    setUserData({ ...userData, [event.target.name]: event.target.value });
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

  return (
    <main className="relative min-h-screen overflow-hidden bg-white px-4 py-8 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-50/70 blur-3xl"
      />

      <section
        aria-labelledby="account-details-title"
        className="relative mx-auto max-w-xs rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.25)] sm:p-5"
      >
        <div className="mb-5">
          <h1 id="account-details-title" className="text-xl font-bold tracking-tight text-slate-900">
            Account details
          </h1>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="username" className="mb-1.5 block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              id="username"
              type="text"
              name="username"
              autoComplete="name"
              onChange={handleChange}
              value={userData.username}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="useremail" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="useremail"
              type="email"
              name="useremail"
              autoComplete="email"
              onChange={handleChange}
              value={userData.useremail}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="userpassword" className="mb-1.5 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="userpassword"
              type="password"
              name="userpassword"
              autoComplete="new-password"
              onChange={handleChange}
              value={userData.userpassword}
              className={inputClass}
            />
          </div>
        </div>
      </section>
    </main>
  );
};

const Day11task1 = () => {
  const [activeTask, setActiveTask] = useState(1);

  const tasks = [
    { id: 1, label: "Task 1" },
    { id: 2, label: "Task 2" },
    { id: 3, label: "Task 3" },
    { id: 4, label: "Task 4" },
    { id: 5, label: "Task 5" },
  ];

  const renderTask = () => {
    switch (activeTask) {
      case 1:
        return <Task1 />;
      case 2:
        return <Day11task2 />;
      case 3:
        return <Day11task3 />;
      case 4:
        return <Day11task4 />;
      case 5:
        return <Day11task5 />;
      default:
        return <Task1 />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-center gap-3 px-6 py-4 bg-white/95 backdrop-blur border-b border-slate-200">
        {tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => setActiveTask(task.id)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold border transition cursor-pointer ${
              activeTask === task.id
                ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {task.label}
          </button>
        ))}
      </nav>

      <div className="flex-1 w-full">
        {renderTask()}
      </div>
    </div>
  );
};

export default Day11task1;
