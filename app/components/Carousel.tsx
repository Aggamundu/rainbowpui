'use client';
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";

export default function Carousel({ children, autoSlide = false, autoSlideInterval = 3000 }: { children: ReactNode, autoSlide?: boolean, autoSlideInterval?: number }) {
  const [curr, setCurr] = useState(0);

  const prev = () =>
    setCurr(curr => (curr === 0 ? (children as ReactNode[]).length - 1 : curr - 1));

  const next = () =>
    setCurr(curr => (curr === (children as ReactNode[]).length - 1 ? 0 : curr + 1));

  useEffect(() => {
    if (!autoSlide) return;
    const interval = setInterval(next, autoSlideInterval);
    return () => clearInterval(interval);
  }, [autoSlide, autoSlideInterval, next]);
  
  return (
    <div className="overflow-hidden relative">
      <div className="flex transition-transform ease-out duration-500" style={{ transform: `translateX(-${curr * 100}%)` }}>
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-between p-4">
        <button onClick={prev} className="p-1 rounded-full bg-white/80 text-gray-800 hover:bg-white">
          <ChevronLeft size={24} />
        </button>
        <button onClick={next} className="p-1 rounded-full bg-white/80 text-gray-800 hover:bg-white">
          <ChevronRight size={24} />
        </button>
      </div>
      <div className="absolute bottom-4 right-0 left-0 flex items-center justify-center gap-2">
        {(children as ReactNode[]).map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full bg-white hover:bg-white cursor-pointer ${curr === index ? 'p-2' : 'bg-opacity-50'}`}
            onClick={() => setCurr(index)}
          ></div>
        ))}
      </div>

    </div>
  );
}
