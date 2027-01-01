const Productshow = ({ product }) => (
  <article className="flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
    <div className="flex h-52 items-center justify-center bg-stone-50 p-6 sm:h-56">
      <img className="h-full w-full object-contain" src={product.image} alt={product.title} loading="lazy" />
    </div>
    <div className="flex flex-1 flex-col p-4 sm:p-5">
      <span className="mb-2 w-fit rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-600">
        {product.category}
      </span>
      <h2 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-slate-900">{product.title}</h2>
      <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-600">{product.description}</p>
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <p className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</p>
        <p className="text-right text-xs text-slate-500">
          <span className="font-semibold text-amber-700">★ {product.rating?.rate ?? "—"}</span>
          <span className="block">{product.rating?.count ?? 0} reviews</span>
        </p>
      </div>
    </div>
  </article>
);

export default Productshow;
