import { useEffect, useState } from "react";
import Productshow from "./Productshow";
import Task15Nav from "./Task15Nav";

const ProductApi = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error("Could not load the products.");
        const data = await response.json();
        setProducts(data);
      } catch (fetchError) {
        setError(fetchError.message || "Something went wrong while loading products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="min-h-screen bg-[#f3f6f4] bg-[radial-gradient(ellipse_at_top,#d7ece4_0%,transparent_58%)] px-4 py-8 text-slate-800 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex justify-center">
          <Task15Nav />
        </div>
        <header className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Day 15 · Task 3
          </p>
          <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h1 className="font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Product store
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Browse our latest picks.
              </p>
            </div>
            {!loading && !error && (
              <span className="rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm">
                {products.length} products
              </span>
            )}
          </div>
        </header>

        {loading ? (
          <div
            className="rounded-2xl border border-emerald-950/10 bg-white px-5 py-14 text-center text-sm text-slate-600 shadow-sm"
            role="status"
          >
            Loading products…
          </div>
        ) : error ? (
          <div
            className="rounded-2xl border border-rose-200 bg-white px-5 py-14 text-center text-sm text-rose-700 shadow-sm"
            role="alert"
          >
            {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <Productshow key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default ProductApi;
