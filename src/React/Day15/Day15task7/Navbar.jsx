import { ShoppingBag } from "lucide-react";

const Navbar = ({ cart }) => {
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
  return <header className="border-b border-stone-200 bg-[#fbfaf7]"><nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"><a href="#top" className="font-serif text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">Sunday <span className="text-emerald-800">Market</span></a><a href="#cart" className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-emerald-800 hover:text-emerald-900"><ShoppingBag size={17} aria-hidden="true" /><span>Bag</span><span className="grid h-5 min-w-5 place-items-center rounded-full bg-emerald-900 px-1 text-xs text-white">{totalQuantity}</span></a></nav></header>;
};
export default Navbar;
