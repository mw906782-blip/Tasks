import { useEffect, useState } from "react";

const Day12task3 = () => {

  const [count , setCount] = useState(0)

  useEffect(()=>{
    const timerId = setInterval(()=>{
      setCount((prev)=> prev + 1)
    }, 1000)
  }, [])
  return (
    <div className="flex flex-col items-center justify-between bg-slate-900 text-white w-72 p-8 rounded-3xl border border-slate-800 shadow-xl">
      <div className="text-center">
        <p className="text-xs font-medium tracking-widest text-slate-400 uppercase">
          Task 03
        </p>
        <p className="text-xs text-slate-500 mt-1">
          setInterval — every 1s
        </p>
      </div>

      <h1 className="text-6xl font-semibold tabular-nums tracking-tight my-8">
        {count}
      </h1>

      <div className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-medium">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        Running
      </div>
    </div>
  );
};

export default Day12task3;
