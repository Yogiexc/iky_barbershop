"use client";

import { motion } from "framer-motion";
import { Scissors } from "lucide-react";

const team = [
  {
    name: "Iky",
    role: "Master Barber",
    exp: "10+ Years",
    specialty: "Fades & Hair Tattoo",
    img: "/galery/iky.png", // Using placeholder from sequence
  }
];

export default function Team() {
  return (
    <section id="team" className="py-32 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="mb-20 text-center">
          <h2 className="text-6xl md:text-8xl font-bebas text-white mb-4">MEET THE <span className="text-gold">MASTERS</span></h2>
        </div>

        <div className="flex flex-wrap justify-center gap-12 max-w-6xl mx-auto">
          {team.map((member, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group relative w-full sm:w-[350px]"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-full border border-white/10 group-hover:border-gold transition-colors duration-500 relative bg-[#111]">
                {/* Image */}
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  style={{ backgroundImage: `url(${member.img})` }}
                />
                
                {/* Overlay reveal */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-center">
                  <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-gold font-bebas text-2xl mb-1">{member.exp}</p>
                    <p className="text-white font-manrope text-sm uppercase flex items-center justify-center gap-2">
                      <Scissors size={14} className="text-gold"/> {member.specialty}
                    </p>
                    <div className="mt-4 flex justify-center">
                      <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-black transition-colors">
                        <span className="text-xs font-bebas font-bold">IG</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <h3 className="text-4xl font-bebas text-white">{member.name}</h3>
                <p className="text-white/50 font-manrope uppercase text-sm tracking-widest">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
