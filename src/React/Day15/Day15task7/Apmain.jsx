import { useEffect, useState } from "react";
import { AlertCircle, LoaderCircle, Sparkles } from "lucide-react";
import Navbar from "./Navbar";
import Productlist from "./Productlist";
import Cart from "./Cart";
import Task15Nav from "../Task15Nav";

const Apmain = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cart")) || []; } catch { return []; }
  });
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        setLoadError(false);
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) throw new Error("Could not load products");
        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.error(error);
        setLoadError(true);
      } finally { setLoading(false); }
    };
    fetchProducts();
  }, []);

  useEffect(() => { localStorage.setItem("cart", JSON.stringify(cart)); }, [cart]);

  const handleAddToCart = (product) => setCart((prev) => {
    const existingProduct = prev.find((item) => item.id === product.id);
    return existingProduct ? prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...prev, { ...product, quantity: 1 }];
  });
  const handleIncrement = (id) => setCart((prev) => prev.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  const handleDecrement = (id) => setCart((prev) => prev.map((item) => item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item));
  const handleRemove = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
  const handleClearCart = () => setCart([]);

  return <div id="top" className="min-h-screen bg-[#fbfaf7] text-stone-800">
    <Navbar cart={cart} />
    <main className="mx-auto max-w-7xl px-5 pb-16 pt-9 sm:px-8 sm:pt-12">
      <div className="mb-7 flex justify-center"><Task15Nav /></div>
      <section className="mb-8 rounded-3xl bg-[#e9eee5] px-6 py-8 sm:mb-10 sm:px-10 sm:py-11"><div className="max-w-xl"><p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-900"><Sparkles size={14} /> Thoughtfully picked</p><h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-stone-900 sm:text-5xl">Little things,<br className="hidden sm:block" /> beautifully chosen.</h1><p className="mt-3 max-w-md text-sm leading-6 text-stone-600">A considered collection for everyday living. Find a new favorite and make it yours.</p></div></section>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]">
        <section aria-label="Products"><div className="mb-5 flex items-end justify-between gap-3"><div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-800">The collection</p><h2 className="mt-1 font-serif text-2xl font-semibold text-stone-900">Shop the edit</h2></div>{!loading && products.length > 0 && <span className="text-xs text-stone-500">{products.length} pieces</span>}</div>
          {loading ? <div className="flex min-h-48 items-center justify-center gap-2 text-sm text-stone-500"><LoaderCircle size={18} className="animate-spin text-emerald-800" /> Gathering the collection…</div> : loadError ? <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800"><AlertCircle className="mb-2" size={19} /><p>We couldn’t load the collection. Please refresh to try again.</p></div> : products.length === 0 ? <p className="py-12 text-center text-sm text-stone-500">No products are available right now.</p> : <Productlist products={products} handleAddToCart={handleAddToCart} />}
        </section>
        <Cart cart={cart} handleIncrement={handleIncrement} handleDecrement={handleDecrement} handleRemove={handleRemove} handleClearCart={handleClearCart} />
      </div>
    </main>
  </div>;
};
export default Apmain;
