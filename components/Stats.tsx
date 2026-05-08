"use client";

import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function Counter({ from, to, suffix, duration = 2 }: { from: number, to: number, suffix: string, duration?: number }) {
  const [count, setCount] = useState(from);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(to); // ensure exact value
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-6xl md:text-7xl font-bebas text-gold mb-2">
        {count}{suffix}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-24 bg-black border-y border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay opacity-10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="flex flex-col items-center">
            <Counter from={0} to={500} suffix="+" />
            <p className="text-white/60 font-manrope uppercase text-sm tracking-widest mt-2">Customers</p>
          </div>
          <div className="flex flex-col items-center">
            <Counter from={0} to={5} suffix=".0" />
            <p className="text-white/60 font-manrope uppercase text-sm tracking-widest mt-2">Rating</p>
          </div>
          <div className="flex flex-col items-center">
            <Counter from={0} to={9} suffix="+" />
            <p className="text-white/60 font-manrope uppercase text-sm tracking-widest mt-2">Services</p>
          </div>
          <div className="flex flex-col items-center">
            <Counter from={0} to={100} suffix="%" />
            <p className="text-white/60 font-manrope uppercase text-sm tracking-widest mt-2">Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}
