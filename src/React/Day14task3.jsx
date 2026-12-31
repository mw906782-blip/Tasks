import { useEffect, useState } from "react";

const Day14task3 = () => {
  const [datas, setDatas] = useState([]);
  const [search, setSearch] = useState("");
  const [category, selectCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) throw new Error("Could not load products.");
        const data = await res.json();
        setDatas(data.products ?? []);
      } catch (err) {
        setError(err.message || "Something went wrong while loading products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [...new Set(datas.map((product) => product.category))];
  const filteredProducts = datas.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium tracking-widest text-violet-500 uppercase">
            Task 03
          </p>
          <h1 className="text-2xl font-semibold text-indigo-950 mt-1">
            Find Your Product
          </h1>
          <p className="text-sm text-indigo-700/70 mt-2">
            Search products or choose a category to narrow the list.
          </p>
        </div>
        <label className="w-full sm:w-80">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-violet-200 text-sm text-indigo-950 placeholder:text-violet-300 shadow-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 transition"
          />
        </label>
      </header>

      <div className="flex flex-wrap gap-2 mb-7">
        {["All", ...categories].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => selectCategory(item)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition cursor-pointer ${
              category === item
                ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                : "bg-white text-indigo-700 border-violet-200 hover:bg-violet-50 hover:text-indigo-950"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm text-indigo-600">
          Loading products...
        </div>
      ) : error ? (
        <div className="py-20 text-center text-sm text-rose-600">{error}</div>
      ) : (
        <>
          <p className="text-xs font-medium text-indigo-600 mb-4">
            {filteredProducts.length} products found
          </p>
          {filteredProducts.length === 0 ? (
            <div className="py-20 rounded-3xl border border-dashed border-violet-300 bg-violet-50 text-center text-sm text-indigo-600">
              No products found. Try another search or category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col justify-between bg-white text-indigo-950 rounded-3xl border border-violet-100 shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-lg transition duration-200"
                >
                    <div className="bg-violet-50 h-48 p-5 flex items-center justify-center">
                    <img
                      src={product.thumbnail || product.images?.[0]}
                      alt={product.title}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col flex-1 justify-between p-5">
                    <div>
                      <span className="inline-block text-[11px] font-medium uppercase tracking-wider text-violet-700 bg-violet-100 px-2.5 py-1 rounded-full mb-3">
                        {product.category}
                      </span>
                    <h2 className="text-sm font-semibold leading-snug text-indigo-950 line-clamp-2">
                        {product.title}
                      </h2>
                    </div>
                    <p className="text-lg font-semibold tabular-nums text-violet-700 mt-4">
                      ${product.price}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
};

export default Day14task3;
