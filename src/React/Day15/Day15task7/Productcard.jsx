import { Plus } from "lucide-react";

const Productcard = ({ product, handleAddtoCart }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-[0_8px_24px_-20px_rgba(28,25,23,.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-24px_rgba(28,25,23,.35)]">
    <div className="aspect-[4/3] overflow-hidden bg-stone-100">
      <img className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" src={product.thumbnail} alt={product.title} loading="lazy" />
    </div>
    <div className="flex flex-1 flex-col p-4 sm:p-5">
      <div className="flex flex-1 items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="line-clamp-2 min-h-12 font-serif text-lg font-semibold leading-tight text-stone-900">{product.title}</h3>
          <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-relaxed text-stone-500">{product.description}</p>
        </div>
        <span className="shrink-0 text-sm font-semibold text-emerald-900">₹{product.price}</span>
      </div>
      <button type="button" onClick={() => handleAddtoCart(product)} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800">
        <Plus size={16} aria-hidden="true" /> Add to bag
      </button>
    </div>
  </article>
);

export default Productcard;
