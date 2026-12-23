import { useState } from "react";

const Day8task1 = () => {
  const [fruits, setFruits] = useState(["Apple", "Mango", "Watermelon"]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleSave = (event) => {
    event.preventDefault();

    const fruitName = input.trim();
    if (!fruitName) return;

    if (editIndex === null) {
      setFruits((previousFruits) => [...previousFruits, fruitName]);
    } else {
      setFruits((previousFruits) =>
        previousFruits.map((fruit, index) =>
          index === editIndex ? fruitName : fruit,
        ),
      );
    }

    setInput("");
    setEditIndex(null);
  };

  const handleEdit = (index) => {
    setInput(fruits[index]);
    setEditIndex(index);
  };

  const handleDelete = (deleteIndex) => {
    setFruits((previousFruits) =>
      previousFruits.filter((_, index) => index !== deleteIndex),
    );

    if (editIndex === deleteIndex) {
      setInput("");
      setEditIndex(null);
    } else if (editIndex !== null && deleteIndex < editIndex) {
      setEditIndex((previousIndex) => previousIndex - 1);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <section className="mx-auto max-w-lg rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h1 className="mb-5 text-2xl font-semibold text-gray-800">Fruit Management</h1>

          <form onSubmit={handleSave} className="mb-6 flex gap-2">
            <label htmlFor="fruit-name" className="sr-only">Fruit name</label>
            <input
              id="fruit-name"
              type="text"
              placeholder="Add a fruit, like Pineapple"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="min-w-0 flex-1 rounded border border-gray-300 px-3 py-2 text-gray-800 outline-none focus:border-green-600"
            />
            <button type="submit" className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700">
              {editIndex === null ? "Add" : "Update"}
            </button>
          </form>

          <div className="space-y-2">
            {fruits.length === 0 ? (
              <p className="py-3 text-gray-500">No fruits added yet.</p>
            ) : fruits.map((fruit, index) => (
              <div key={`${fruit}-${index}`} className="flex items-center justify-between rounded border border-gray-200 px-3 py-2">
                <span className="text-gray-800">{fruit}</span>
                <div className="flex gap-2">
                  <button type="button" onClick={() => handleEdit(index)} aria-label={`Edit ${fruit}`} className="rounded px-2 py-1 text-sm text-blue-600 hover:bg-blue-50">Edit</button>
                  <button type="button" onClick={() => handleDelete(index)} aria-label={`Delete ${fruit}`} className="rounded px-2 py-1 text-sm text-red-600 hover:bg-red-50">Delete</button>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-gray-500">Total fruits: {fruits.length}</p>
      </section>
    </main>
  );
};

export default Day8task1;
