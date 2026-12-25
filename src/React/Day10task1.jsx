import { useState } from "react";

const emptyUser = { username: "", userage: "", useremail: "" };

const Day10task1 = () => {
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

export default Day10task1;
