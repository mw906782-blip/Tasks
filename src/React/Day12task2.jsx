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
    <div className="flex flex-col items-center justify-between bg-indigo-950 text-white w-72 p-8 rounded-3xl border border-indigo-900 shadow-xl">
      <div className="text-center">
        <p className="text-xs font-medium tracking-widest text-violet-300 uppercase">
          Task 02
        </p>
        <p className="text-xs text-indigo-300 mt-1">
          useEffect() — every render
        </p>
      </div>

      <h2 className="text-6xl font-semibold tabular-nums tracking-tight my-8">
        {count}
      </h2>

      <button
        onClick={handleClick}
        className="w-full py-2.5 rounded-xl bg-violet-400 text-indigo-950 text-sm font-semibold tracking-wide hover:bg-violet-300 active:scale-95 transition cursor-pointer"
      >
        Count
      </button>
    </div>
  );
};

export default Day12task2;
