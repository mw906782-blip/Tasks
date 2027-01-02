const Productshow = ({ product }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-[0_8px_24px_-14px_rgba(6,78,59,0.16)] transition duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_18px_36px_-18px_rgba(6,78,59,0.24)]">
    <div className="flex h-52 items-center justify-center bg-gradient-to-b from-emerald-50/45 to-slate-50/70 p-6 sm:h-56">
      <img
        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        src={product.image}
        alt={product.title}
        loading="lazy"
      />
    </div>
    <div className="flex flex-1 flex-col p-4 sm:p-5">
      <span className="mb-2.5 w-fit rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold capitalize tracking-wide text-emerald-800">
        {product.category}
      </span>
      <h2 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-slate-900">
        {product.title}
      </h2>
      <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-600">
        {product.description}
      </p>
      <div className="mt-auto flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
        <p className="text-lg font-bold tabular-nums text-emerald-950">
          ${product.price.toFixed(2)}
        </p>
        <p className="text-right text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-700">
            ★ {product.rating?.rate ?? "—"}
          </span>
          <span className="mt-1 block">{product.rating?.count ?? 0} reviews</span>
        </p>
      </div>
    </div>
  </article>
);

export default Productshow;
