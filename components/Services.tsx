"use client";

import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const services = [
  { name: "Regular Cut", price: "15K", desc: "potong rambut biasa", span: "col-span-1 md:col-span-2 lg:col-span-2" },
  { name: "Premium Cut", price: "20K", desc: "potong rambut + pomade + styling", span: "col-span-1 md:col-span-2 lg:col-span-2" },
  { name: "Hairwash Massage", price: "10K", desc: "keramas + pijat ringan", span: "col-span-1 md:col-span-2 lg:col-span-2" },
  { name: "Hair Tattoo", price: "5K", desc: "ukiran / gambar rambut", span: "col-span-1 md:col-span-3 lg:col-span-3" },
  { name: "Basic Colouring", price: "50K", desc: "warna dasar seperti hitam, coklat, biru", span: "col-span-1 md:col-span-3 lg:col-span-3" },
  { name: "Bleaching Colour", price: "50K", desc: "proses bleaching untuk warna terang", span: "col-span-1 md:col-span-2 lg:col-span-2" },
  { name: "Highlight Colour", price: "120K", desc: "pewarnaan highlight tertentu", span: "col-span-1 md:col-span-2 lg:col-span-2" },
  { name: "Full Block Colour", price: "150K", desc: "warna penuh seluruh rambut", span: "col-span-1 md:col-span-2 lg:col-span-2" },
  { name: "Perming", price: "200K", desc: "rambut curly / wave modern", span: "col-span-1 md:col-span-3 lg:col-span-3" },
];

function BentoCard({ service, index }: { service: any; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      className={`relative overflow-hidden rounded-2xl glass-card p-8 group cursor-pointer ${service.span}`}
    >
      {/* Glow Effect */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(212, 175, 55, 0.1), transparent 40%)`,
        }}
      />

      {/* Animated Border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/30 rounded-2xl transition-colors duration-500"></div>

      <div className="relative z-10 flex flex-col h-full justify-between gap-4 group-hover:scale-[1.02] transition-transform duration-500">
        <div className="flex justify-between items-start gap-4">
          <h3 className="text-3xl font-bebas text-white group-hover:text-gold transition-colors">{service.name}</h3>
          <span className="text-gold font-bebas text-2xl">{service.price}</span>
        </div>
        <p className="text-white/60 font-manrope text-sm uppercase tracking-wider">{service.desc}</p>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-bebas text-white mb-4"
          >
            OUR <span className="text-gold">SERVICES</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/60 uppercase tracking-widest text-sm"
          >
            Premium grooming tailored for you
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {services.map((service, index) => (
            <BentoCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
