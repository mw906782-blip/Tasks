import { useState } from "react";

const Day10task2 = () => {
  const [userData, setUserData] = useState({
    username: "",
    userage: "",
    useremail: "",
  });

  const [arr, setArr] = useState([]);

  const handleChange = (event) => {
    setUserData({ ...userData, [event.target.name]: event.target.value });
  };

  const handleClick = (event) => {
    event.preventDefault();

    const newUser = {
      id: crypto.randomUUID(),
      username: userData.username,
      userage: userData.userage,
      useremail: userData.useremail,
    };

    setArr((previousUsers) => [...previousUsers, newUser]);
    setUserData({ username: "", userage: "", useremail: "" });
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100";

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">User Details</h1>
          <p className="mt-2 text-gray-600">Add a user and view the saved details.</p>
        </header>

        <div className="overflow-x-auto pb-2">
          <div className="grid min-w-[520px] grid-cols-2 items-start gap-4">
            <form
              onSubmit={handleClick}
              className="space-y-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-gray-800">Add a user</h2>

              <div className="space-y-4">
                <div>
                  <label htmlFor="username" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Name
                  </label>
                  <input
                    id="username"
                    required
                    type="text"
                    placeholder="Enter the name"
                    name="username"
                    onChange={handleChange}
                    value={userData.username}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="userage" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Age
                  </label>
                  <input
                    id="userage"
                    required
                    min="1"
                    type="number"
                    placeholder="Enter the age"
                    name="userage"
                    onChange={handleChange}
                    value={userData.userage}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="useremail" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    id="useremail"
                    required
                    type="email"
                    placeholder="Enter the email"
                    name="useremail"
                    onChange={handleChange}
                    value={userData.useremail}
                    className={inputClass}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-green-600 px-4 py-2.5 font-semibold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Add user
              </button>
            </form>

            <section
              aria-labelledby="user-list-heading"
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <h2 id="user-list-heading" className="text-xl font-semibold text-gray-800">
                Added users
              </h2>
              <div className="mt-5 space-y-3">
                {arr.length === 0 ? (
                  <p className="rounded-lg bg-gray-50 px-4 py-6 text-center text-gray-500">
                    No users added yet.
                  </p>
                ) : (
                  arr.map((user) => (
                    <article key={user.id} className="rounded-lg border border-gray-200 p-4">
                      <h3 className="font-semibold text-gray-900">{user.username}</h3>
                      <p className="mt-1 text-sm text-gray-600">Age: {user.userage}</p>
                      <p className="text-sm text-gray-600">{user.useremail}</p>
                    </article>
                  ))
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Day10task2;
