"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MapPin, Phone } from "lucide-react";

const navLinks = [
  { title: "Home", href: "#home" },
  { title: "About", href: "#about" },
  { title: "Services", href: "#services" },
  { title: "Gallery", href: "#gallery" },
  { title: "Team", href: "#team" },
  { title: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bebas text-white tracking-widest relative z-50">
            IKY <span className="text-gold">BARBERSHOP</span>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white relative z-50 p-2 hover:text-gold transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-black flex flex-col justify-center items-center"
          >
            <div className="absolute inset-0 noise-overlay opacity-10"></div>
            
            <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
              
              {/* Left Side: Contact / Info */}
              <div className="flex flex-col justify-center space-y-8 text-white/70">
                <div className="space-y-4">
                  <h3 className="text-gold font-bebas text-2xl tracking-wider">Location</h3>
                  <p className="flex items-start gap-3">
                    <MapPin className="text-gold shrink-0 mt-1" size={20} />
                    <span>Jl. Flamboyan Raya, Sawah, Sanggrahan,<br/>Kec. Grogol, Kab. Sukoharjo<br/>Jawa Tengah 57552</span>
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-gold font-bebas text-2xl tracking-wider">Contact</h3>
                  <p className="flex items-center gap-3">
                    <Phone className="text-gold" size={20} />
                    <span>0812-4942-2367</span>
                  </p>
                </div>
                <div className="flex gap-4 pt-4">
                  <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-all">
                    <span className="text-sm font-bebas font-bold">IG</span>
                  </a>
                  {/* Add more icons if needed */}
                </div>
              </div>

              {/* Right Side: Links */}
              <div className="flex flex-col justify-center items-start space-y-4">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={i}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-5xl md:text-7xl font-bebas text-white hover:text-gold transition-colors"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  >
                    {link.title}
                  </motion.a>
                ))}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
