import { useEffect, useState } from "react";

const Day12task5 = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      setCount((p) => p + 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  useEffect(() => {
    console.log("Count Value:", count);
  }, [count]);

  const handleIncre = () => {
    setCount((p) => p + 1);
  };

  return (
    <div className="flex flex-col items-center justify-between bg-slate-900 text-white w-72 p-8 rounded-3xl border border-slate-800 shadow-xl">
      <div className="text-center">
        <p className="text-xs font-medium tracking-widest text-slate-400 uppercase">
          Task 05
        </p>
        <p className="text-xs text-slate-500 mt-1">
          setInterval + useEffect([count])
        </p>
      </div>

      <h1 className="text-6xl font-semibold tabular-nums tracking-tight my-8">
        {count}
      </h1>

      <button
        onClick={handleIncre}
        className="w-full py-2.5 rounded-xl bg-white text-slate-900 text-sm font-semibold tracking-wide hover:bg-slate-200 active:scale-95 transition cursor-pointer"
      >
        Increment
      </button>
    </div>
  );
};

export default Day12task5;
