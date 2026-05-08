"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1]);

  const text = "IKY Barbershop hadir untuk memberikan pengalaman grooming modern dengan hasil presisi, stylish, dan nyaman untuk semua kalangan.";
  const words = text.split(" ");

  return (
    <section id="about" ref={containerRef} className="py-32 bg-black relative overflow-hidden min-h-screen flex items-center">
      <div className="absolute inset-0 noise-overlay opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Cinematic Typography */}
        <div>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-8"
          >
            <h2 className="text-gold font-bebas text-3xl tracking-widest mb-4">THE STORY</h2>
            <div className="w-20 h-1 bg-gold"></div>
          </motion.div>

          <div className="text-4xl md:text-5xl lg:text-6xl font-bebas text-white leading-[1.2] tracking-wide">
            {words.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-3 mb-2"
                initial={{ opacity: 0.2, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                viewport={{ once: true, margin: "-100px" }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Expanding Image Effect */}
        <div className="relative h-[60vh] lg:h-[80vh] w-full overflow-hidden rounded-sm">
          <motion.div 
            style={{ y, scale }} 
            className="absolute inset-[-10%] w-[120%] h-[120%]"
          >
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: "url('/sequence/ezgif-frame-145.jpg')" }}
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
