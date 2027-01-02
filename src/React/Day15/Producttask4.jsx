import { useEffect, useState } from "react";
import Task15Nav from "./Task15Nav";

const Producttask4 = () => {
  const [products, setProducts] = useState([]);
  const [price, setPrice] = useState("");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");
  const [cateNew, setCateNew] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=100");
        if (!res.ok) {
          throw new Error("Failed to fetch Products");
        }
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  let copy = [...products];

  const handleChange = (e) => {
    setPrice(e.target.value);
  };

  if (price === "above1000") {
    copy = copy.filter((e) => e.price > 1000);
  }
  if (price === "above2000") {
    copy = copy.filter((e) => e.price > 2000);
  }
  if (price === "below1000") {
    copy = copy.filter((e) => e.price < 1000);
  }
  if (price === "below2000") {
    copy = copy.filter((e) => e.price < 2000);
  }
  if (price === "between") {
    copy = copy.filter((e) => e.price >= 2000 && e.price <= 3000);
  }

  const handleSort = (e) => {
    setSort(e.target.value);
  };

  if (sort === "low") {
    copy = copy.sort((a, b) => a.price - b.price);
  }
  if (sort === "high") {
    copy = copy.sort((a, b) => b.price - a.price);
  }

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  if (search) {
    copy = copy.filter((e) =>
      e.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  const uniqueCategories = [...new Set(products.map((e) => e.category))];

  const handleCate = (e) => {
    setCateNew(e.target.value);
  };

  if (cateNew) {
    copy = copy.filter((e) => e.category === cateNew);
  }

  const hasFilters = Boolean(search || price || sort || cateNew);

  const handleReset = () => {
    setSearch("");
    setPrice("");
    setSort("");
    setCateNew("");
  };

  return (
    <main className="min-h-screen bg-[#f3f6f4] bg-[radial-gradient(ellipse_at_top,#d7ece4_0%,transparent_58%)] px-4 py-8 text-slate-800 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex justify-center">
          <Task15Nav />
        </div>

        <header className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Day 15 · Task 4
          </p>
          <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Product Explorer
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Search, filter by price or category, and sort the catalog.
              </p>
            </div>

            {!loading && !error && (
              <div className="flex items-center gap-2">
                {hasFilters && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
                  >
                    Clear filters
                  </button>
                )}
                <span className="rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm">
                  Total Products: {copy.length}
                </span>
              </div>
            )}
          </div>
        </header>

        <section
          aria-label="Product filters"
          className="mb-6 rounded-2xl border border-emerald-950/10 bg-white p-4 shadow-[0_12px_32px_-16px_rgba(6,78,59,0.16)] sm:p-5"
        >
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <Search search={search} handleSearch={handleSearch} />
            <Price price={price} handleChange={handleChange} />
            <Sorting sort={sort} handleSort={handleSort} />
            <Category
              cateNew={cateNew}
              handleCate={handleCate}
              uniqueCategories={uniqueCategories}
            />
          </div>
        </section>

        {loading ? (
          <div
            className="rounded-2xl border border-emerald-950/10 bg-white px-5 py-14 text-center text-sm text-slate-600 shadow-sm"
            role="status"
          >
            Loading Products…
          </div>
        ) : error ? (
          <div
            className="rounded-2xl border border-rose-200 bg-white px-5 py-14 text-center text-sm text-rose-700 shadow-sm"
            role="alert"
          >
            Error: {error}
          </div>
        ) : copy.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-emerald-200 bg-white px-5 py-14 text-center shadow-sm">
            <p className="font-serif text-xl font-semibold text-slate-900">
              No Products Found
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              Try adjusting your search or filter selections.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 cursor-pointer rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {copy.map((e) => (
              <article
                key={e.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-[0_8px_24px_-14px_rgba(6,78,59,0.16)] transition duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_18px_36px_-18px_rgba(6,78,59,0.24)]"
              >
                <div className="flex h-52 items-center justify-center bg-gradient-to-b from-emerald-50/45 to-slate-50/70 p-5 sm:h-56">
                  <img
                    src={e.thumbnail}
                    alt={e.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <span className="mb-2.5 w-fit rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold capitalize tracking-wide text-emerald-800">
                    {e.category.replace(/-/g, " ")}
                  </span>

                  <h2 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-slate-900">
                    {e.title}
                  </h2>

                  <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-600">
                    {e.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <p className="text-lg font-bold tabular-nums text-emerald-950">
                      ₹{e.price}
                    </p>
                    <p className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                      <span aria-hidden="true">★</span>
                      {e.rating}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-500/15";

const Search = ({ search, handleSearch }) => {
  return (
    <div>
      <label htmlFor="product-search" className="mb-1 block text-xs font-semibold text-slate-600">
        Search
      </label>
      <input
        id="product-search"
        type="text"
        placeholder="Search Products..."
        value={search}
        onChange={handleSearch}
        className={fieldClass}
      />
    </div>
  );
};

const Price = ({ price, handleChange }) => {
  return (
    <div>
      <label htmlFor="price-filter" className="mb-1 block text-xs font-semibold text-slate-600">
        Price
      </label>
      <select
        id="price-filter"
        value={price}
        onChange={handleChange}
        className={`${fieldClass} cursor-pointer`}
      >
        <option value="">All Prices</option>
        <option value="above1000">Above ₹1000</option>
        <option value="above2000">Above ₹2000</option>
        <option value="below1000">Below ₹1000</option>
        <option value="below2000">Below ₹2000</option>
        <option value="between">Between ₹2000 and ₹3000</option>
      </select>
    </div>
  );
};

const Sorting = ({ sort, handleSort }) => {
  return (
    <div>
      <label htmlFor="sort-filter" className="mb-1 block text-xs font-semibold text-slate-600">
        Sort by
      </label>
      <select
        id="sort-filter"
        value={sort}
        onChange={handleSort}
        className={`${fieldClass} cursor-pointer`}
      >
        <option value="">Default Sorting</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </div>
  );
};

const Category = ({ cateNew, uniqueCategories, handleCate }) => {
  return (
    <div>
      <label htmlFor="category-filter" className="mb-1 block text-xs font-semibold text-slate-600">
        Category
      </label>
      <select
        id="category-filter"
        value={cateNew}
        onChange={handleCate}
        className={`${fieldClass} cursor-pointer capitalize`}
      >
        <option value="">All Categories</option>
        {uniqueCategories.map((e) => (
          <option value={e} key={e} className="capitalize">
            {e.replace(/-/g, " ")}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Producttask4;
