import { useState } from "react";

function App() {
  const [count, setCount] = useState(100);

  const sum = () => setCount((prev) => prev + 5);
  const sub = () => setCount((prev) => prev - 5);
  const mult = () => setCount((prev) => prev * 5);
  const divide = () => setCount((prev) => Math.round(prev / 5));

  return (
    <div className="min-h-screen bg-zinc-100 flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-xl">
          {/* Значение */}
          <div className="p-12 text-center border-b border-zinc-100">
            <div className="text-7xl font-bold text-zinc-900 tracking-tighter mb-2">
              {count}
            </div>
            <p className="text-zinc-500 text-sm tracking-wide">СЧЁТЧИК</p>
          </div>

          {/* Кнопки */}
          <div className="p-6 grid grid-cols-2 gap-4">
            <button
              onClick={sum}
              className="bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 transition-all text-zinc-100 font-medium py-6 rounded-2xl flex flex-col items-center gap-2 shadow-md"
            >
              <span className="text-4xl">➕</span>
              <span className="text-base">+5</span>
            </button>

            <button
              onClick={sub}
              className="bg-rose-600 hover:bg-rose-500 active:bg-rose-700 transition-all text-zinc-100 font-medium py-6 rounded-2xl flex flex-col items-center gap-2 shadow-md"
            >
              <span className="text-4xl">➖</span>
              <span className="text-base">-5</span>
            </button>

            <button
              onClick={mult}
              className="bg-amber-600 hover:bg-amber-500 active:bg-amber-700 transition-all text-zinc-100 font-medium py-6 rounded-2xl flex flex-col items-center gap-2 shadow-md"
            >
              <span className="text-4xl">×</span>
              <span className="text-base">×5</span>
            </button>

            <button
              onClick={divide}
              className="bg-sky-600 hover:bg-sky-500 active:bg-sky-700 transition-all text-zinc-100 font-medium py-6 rounded-2xl flex flex-col items-center gap-2 shadow-md"
            >
              <span className="text-4xl">÷</span>
              <span className="text-base">÷5</span>
            </button>
          </div>
        </div>

        <p className="text-center text-zinc-500 text-xs mt-8 tracking-widest">
          РАЗРАБОТКА ИНТЕЛЛЕКТУАЛЬНЫХ ИНТЕРФЕЙСОВ
        </p>
      </div>
    </div>
  );
}

export default App;