import { useEffect, useState } from "react";
import Day14task2 from "./Day14task2";
import Day14task3 from "./Day14task3";

const Task1 = () => {
  const [datas, setDatas] = useState([]);
  const [search, setSearch] = useState("");

  const fetchd = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setDatas(data);
    } catch (error) {
      console.log("Error", error);
    }
  };

  useEffect(() => {
    fetchd();
  }, []);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const searching = datas.filter(
    (e) =>
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.price.toString().includes(search)
  );

  return (
    <>
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-widest text-slate-400 uppercase">
              Task 01
            </p>
            <h1 className="text-2xl font-semibold text-slate-900 mt-1">
              Product Catalog
            </h1>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <input
              type="text"
              onChange={handleSearch}
              value={search}
              placeholder="Search by name or price..."
              className="w-full sm:w-72 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition"
            />
            <span className="shrink-0 text-xs font-medium text-slate-500">
              {searching.length} items
            </span>
          </div>
        </div>

        {searching.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 rounded-3xl border border-dashed border-slate-300 bg-white text-center">
            <p className="text-base font-medium text-slate-700">No Data Found</p>
            <p className="text-sm text-slate-400 mt-1">
              Try a different product name or price.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {searching.map((e) => (
              <article
                key={e.id}
                className="flex flex-col justify-between bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-lg overflow-hidden hover:-translate-y-1 transition-transform duration-200"
              >
                <div className="bg-white h-48 p-5 flex items-center justify-center">
                  <img
                    src={e.image}
                    alt={e.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-col flex-1 justify-between p-5">
                  <div>
                    <span className="inline-block text-[11px] font-medium uppercase tracking-wider text-slate-400 bg-slate-800 px-2.5 py-1 rounded-full mb-3">
                      {e.category}
                    </span>
                    <h2 className="text-sm font-semibold leading-snug text-white line-clamp-2">
                      {e.title}
                    </h2>
                  </div>

                  <p className="text-lg font-semibold tabular-nums text-emerald-400 mt-4">
                    ${e.price}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

const Day14task1 = () => {
  const [activeTask, setActiveTask] = useState(1);

  const tasks = [
    { id: 1, label: "Task 1" },
    { id: 2, label: "Task 2" },
    { id: 3, label: "Task 3" },
  ];

  const renderTask = () => {
    switch (activeTask) {
      case 1:
        return <Task1 />;
      case 2:
        return <Day14task2 />;
      case 3:
        return <Day14task3 />;
      default:
        return <Task1 />;
    }
  };

  return (
    <>
      <div className="flex flex-col min-h-screen bg-slate-100">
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

        <div className="flex-1 w-full">{renderTask()}</div>
      </div>
    </>
  );
};

export default Day14task1;
