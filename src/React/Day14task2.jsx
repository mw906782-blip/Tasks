import { useEffect, useState } from "react";

const Day14task2 = () => {
  const [datas, setData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) throw new Error("Could not load products.");
        const data = await res.json();
        setData(data.products ?? []);
      } catch (err) {
        setError(err.message || "Something went wrong while loading products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = ["All", ...new Set(datas.map((product) => product.category))];
  const filteredProducts =
    selectedCategory === "All"
      ? datas
      : datas.filter((product) => product.category === selectedCategory);

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <header className="mb-8">
        <p className="text-xs font-medium tracking-widest text-slate-400 uppercase">
          Task 02
        </p>
        <h1 className="text-2xl font-semibold text-slate-900 mt-1">
          Shop by Category
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          Choose a category to explore the products.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition cursor-pointer ${
              selectedCategory === category
                ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm text-slate-500">
          Loading products...
        </div>
      ) : error ? (
        <div className="py-20 text-center text-sm text-rose-600">{error}</div>
      ) : filteredProducts.length === 0 ? (
        <div className="py-20 text-center text-sm text-slate-500">
          No products found in this category.
        </div>
      ) : (
        <>
          <p className="text-xs font-medium text-slate-500 mb-4">
            {filteredProducts.length} products
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col justify-between bg-sky-50 text-slate-900 rounded-3xl border border-sky-100 shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-lg transition duration-200"
              >
                <div className="bg-white h-48 p-5 flex items-center justify-center">
                  <img
                    src={product.thumbnail || product.images?.[0]}
                    alt={product.title}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col flex-1 justify-between p-5">
                  <div>
                    <span className="inline-block text-[11px] font-medium uppercase tracking-wider text-sky-700 bg-sky-100 px-2.5 py-1 rounded-full mb-3">
                      {product.category}
                    </span>
                    <h2 className="text-sm font-semibold leading-snug text-slate-900 line-clamp-2">
                      {product.title}
                    </h2>
                  </div>
                  <p className="text-lg font-semibold tabular-nums text-sky-700 mt-4">
                    ${product.price}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
};

export default Day14task2;
