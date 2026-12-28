import { useEffect } from "react";

const Day12task4 = () => {
  useEffect(()=>{
    const setTimeId = setTimeout(() => {
      console.log("One-time message after 3 seconds");
      
    }, 3000);

    return () =>{
      clearTimeout(setTimeId)
    }
  }, [])
  return (
    <div className="flex flex-col items-center justify-between bg-slate-900 text-white w-72 p-8 rounded-3xl border border-slate-800 shadow-xl">
      <div className="text-center">
        <p className="text-xs font-medium tracking-widest text-slate-400 uppercase">
          Task 04
        </p>
        <p className="text-xs text-slate-500 mt-1">
          setTimeout — 3s delay
        </p>
      </div>

      <div className="text-center my-8">
        <h2 className="text-lg font-semibold tracking-tight text-white">
          Check Your Browser Console!
        </h2>
        <p className="text-sm text-slate-400 mt-2">
          Wait for 3 seconds
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-medium">
        <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
        Scheduled
      </div>
    </div>
  );
};

export default Day12task4;
