"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Budi Santoso", text: "Potongan sangat rapi, barberman asik diajak ngobrol. Recommend banget buat yang cari fade rapi!" },
  { name: "Andi Wijaya", text: "Tempat nyaman, premium feel tapi harga masih terjangkau. Cuci rambutnya enak banget pijatannya." },
  { name: "Kevin", text: "Selalu puas potong di Iky Barbershop. Pomade yang dipake juga wanginya enak dan tahan lama." },
  { name: "Deni", text: "Baru pertama kesini langsung cocok sama hasil potongannya. Stylistnya paham banget model rambut modern." },
  { name: "Rizky Firmansyah", text: "Pelayanan mantap, booking gampang lewat WA. Datang langsung potong tanpa antri lama." },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1, duration: 0.3 }}
        >
          <Star size={16} className="fill-gold text-gold" />
        </motion.div>
      ))}
    </div>
  );
}

export default function Testimonials() {
  // Duplicate array for seamless marquee
  const marqueeItems = [...reviews, ...reviews];

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 mb-20 text-center">
        <h2 className="text-6xl md:text-8xl font-bebas text-white mb-4">CLIENT <span className="text-gold">REVIEWS</span></h2>
        <p className="text-white/60 uppercase tracking-widest text-sm">What they say about us</p>
      </div>

      <div className="relative w-full flex overflow-hidden">
        {/* Left Gradient Fade */}
        <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#050505] to-transparent z-10"></div>
        
        <motion.div 
          className="flex gap-6 px-6 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          {marqueeItems.map((review, i) => (
            <div 
              key={i} 
              className="w-[350px] md:w-[450px] glass-card rounded-2xl p-8 shrink-0 whitespace-normal"
            >
              <StarRating />
              <p className="text-white/80 font-manrope text-lg mb-6 line-clamp-4">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bebas text-xl text-gold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-bebas text-xl tracking-wider">{review.name}</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Right Gradient Fade */}
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#050505] to-transparent z-10"></div>
      </div>
    </section>
  );
}
