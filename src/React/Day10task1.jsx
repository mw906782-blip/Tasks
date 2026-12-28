import { useState } from "react";
import Day10task2 from "./Day10task2";

const emptyUser = { username: "", userage: "", useremail: "" };

const Task1 = () => {
  const [userdata, setUserData] = useState(emptyUser);
  const [arr, setArr] = useState([]);

  const handleChange = (event) => {
    setUserData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleAdd = (event) => {
    event.preventDefault();
    setArr((current) => [...current, { ...userdata, id: crypto.randomUUID() }]);
    setUserData(emptyUser);
  };

  const inputClass = "block w-full rounded border border-gray-300 px-3 py-2.5 text-gray-800 outline-none focus:border-green-600";

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <section className="mx-auto max-w-lg rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="mb-5 text-2xl font-semibold text-gray-800">User Management</h1>

        <form onSubmit={handleAdd} className="mb-8 space-y-4">
          <label className="sr-only" htmlFor="user-name">Name</label>
          <input
            id="user-name"
            required
            type="text"
            name="username"
            autoComplete="name"
            placeholder="Enter a name"
            value={userdata.username}
            onChange={handleChange}
            className={inputClass}
          />
          <label className="sr-only" htmlFor="user-age">Age</label>
          <input
            id="user-age"
            required
            min="1"
            max="120"
            type="number"
            name="userage"
            placeholder="Enter an age"
            value={userdata.userage}
            onChange={handleChange}
            className={inputClass}
          />
          <label className="sr-only" htmlFor="user-email">Email</label>
          <input
            id="user-email"
            required
            type="email"
            name="useremail"
            autoComplete="email"
            placeholder="Enter an email"
            value={userdata.useremail}
            onChange={handleChange}
            className={inputClass}
          />
          <button type="submit" className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700">
            Add
          </button>
        </form>

        <div className="space-y-3">
          {arr.length === 0 ? (
            <p className="py-3 text-gray-500">No users added yet.</p>
          ) : (
            arr.map((person) => (
              <div key={person.id} className="flex items-center justify-between gap-3 rounded border border-gray-200 px-4 py-3">
                <div className="min-w-0">
                  <h2 className="truncate font-medium text-gray-800">{person.username}</h2>
                  <a href={`mailto:${person.useremail}`} className="block truncate text-sm text-gray-500 hover:text-gray-800">{person.useremail}</a>
                </div>
                <span className="shrink-0 text-sm text-gray-600">Age: {person.userage}</span>
              </div>
            ))
          )}
        </div>

        <p className="mt-6 text-sm text-gray-500">Total users: {arr.length}</p>
      </section>
    </main>
  );
};

const Day10task1 = () => {
  const [activeTask, setActiveTask] = useState(1);

  const tasks = [
    { id: 1, label: "Task 1" },
    { id: 2, label: "Task 2" },
  ];

  const renderTask = () => {
    switch (activeTask) {
      case 1:
        return <Task1 />;
      case 2:
        return <Day10task2 />;
      default:
        return <Task1 />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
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

export default Day10task1;
