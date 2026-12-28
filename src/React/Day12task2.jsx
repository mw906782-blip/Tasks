import { useEffect, useState } from "react";

const Day12task2 = () => {

    const [count,setCount] = useState(0)

    useEffect(()=>{
        console.log("count value", count);
    })

    const handleClick = () => {
        setCount(count + 1)
    }
  return (
    <div className="flex flex-col items-center justify-between bg-slate-900 text-white w-72 p-8 rounded-3xl border border-slate-800 shadow-xl">
      <div className="text-center">
        <p className="text-xs font-medium tracking-widest text-slate-400 uppercase">
          Task 02
        </p>
        <p className="text-xs text-slate-500 mt-1">
          useEffect() — every render
        </p>
      </div>

      <h2 className="text-6xl font-semibold tabular-nums tracking-tight my-8">
        {count}
      </h2>

      <button
        onClick={handleClick}
        className="w-full py-2.5 rounded-xl bg-white text-slate-900 text-sm font-semibold tracking-wide hover:bg-slate-200 active:scale-95 transition cursor-pointer"
      >
        Count
      </button>
    </div>
  );
};

export default Day12task2;