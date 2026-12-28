import { useEffect, useState } from "react";
import Day12task2 from "./Day12task2";
import Day12task3 from "./Day12task3";
import Day12task4 from "./Day12task4";
import Day12task5 from "./Day12task5";

const Task1 = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("count value:", count);
  }, [count]);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="flex flex-col items-center justify-between bg-slate-900 text-white w-72 p-8 rounded-3xl border border-slate-800 shadow-xl">
      <div className="text-center">
        <p className="text-xs font-medium tracking-widest text-slate-400 uppercase">
          Task 01
        </p>
        <p className="text-xs text-slate-500 mt-1">
          useEffect([count])
        </p>
      </div>

      <h2 className="text-6xl font-semibold tabular-nums tracking-tight my-8">
        {count}
      </h2>

      <button
        onClick={handleClick}
        className="w-full py-2.5 rounded-xl bg-white text-slate-900 text-sm font-semibold tracking-wide hover:bg-slate-200 active:scale-95 transition cursor-pointer"
      >
        Count
      </button>
    </div>
  );
};

const Day12task1 = () => {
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
        return <Day12task2 />;
      case 3:
        return <Day12task3 />;
      case 4:
        return <Day12task4 />;
      case 5:
        return <Day12task5 />;
      default:
        return <Task1 />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen items-center bg-slate-100 p-6">
      <nav className="flex flex-wrap justify-center gap-3 mb-10">
        {tasks.map((task) => (
          <button
            key={task.id}
            onClick={() => setActiveTask(task.id)}
            className={`px-4 py-2 rounded-lg font-medium border transition ${
              activeTask === task.id
                ? "bg-slate-900 text-white border-slate-900 shadow"
                : "bg-white text-slate-900 border-slate-300 hover:bg-slate-200"
            }`}
          >
            {task.label}
          </button>
        ))}
      </nav>

      <div className="flex flex-1 justify-center items-center w-full">
        {renderTask()}
      </div>
    </div>
  );
};

export default Day12task1;