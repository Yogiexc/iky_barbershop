"use client";

import { motion } from "framer-motion";
import { MessageCircle, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const currentHour = new Date().getHours();
  const isOpen = currentHour >= 10 && currentHour < 21; // Assuming 10 AM to 9 PM

  return (
    <footer id="contact" className="relative bg-black pt-32 overflow-hidden flex flex-col">
      <div className="absolute inset-0 noise-overlay opacity-20"></div>

      {/* Booking CTA Section */}
      <div className="container mx-auto px-6 relative z-10 mb-32 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative inline-block"
        >
          {/* Spotlight background animation */}
          <div className="absolute inset-0 bg-gold/20 blur-[100px] rounded-full animate-pulse"></div>
          
          <h2 className="text-7xl md:text-[10rem] font-bebas text-white leading-none mb-8 relative z-10">
            BOOK YOUR <span className="text-gold">STYLE</span>
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-8 relative z-10">
          <a 
            href="https://wa.me/6281249422367" 
            target="_blank" 
            rel="noreferrer"
            className="group relative px-8 py-4 bg-gold text-black rounded-full flex items-center gap-3 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></div>
            <MessageCircle className="relative z-10" />
            <span className="font-bebas text-2xl tracking-widest relative z-10">WHATSAPP BOOKING</span>
          </a>

          <a 
            href="https://maps.google.com/?q=Jl.+Flamboyan+Raya,+Sawah,+Sanggrahan,+Kec.+Grogol,+Kabupaten+Sukoharjo,+Jawa+Tengah+57552" 
            target="_blank" 
            rel="noreferrer"
            className="group px-8 py-4 bg-transparent border border-white/20 text-white rounded-full flex items-center gap-3 hover:border-gold hover:text-gold transition-colors"
          >
            <MapPin />
            <span className="font-bebas text-2xl tracking-widest">GET DIRECTIONS</span>
          </a>
        </div>
      </div>

      {/* Location Section */}
      <div className="container mx-auto px-6 relative z-10 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Map Embed */}
          <div className="glass-card rounded-3xl overflow-hidden h-[400px] relative p-2">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.8988587127715!2d110.78502391060931!3d-7.585966492400585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a15a0c3cd2cc3%3A0x6b77e3cf2dc4202!2sJl.%20Flamboyan%20Raya%2C%20Sawah%2C%20Sanggrahan%2C%20Kec.%20Grogol%2C%20Kabupaten%20Sukoharjo%2C%20Jawa%20Tengah%2057552!5e0!3m2!1sen!2sid!4v1714000000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0, borderRadius: '1.5rem', filter: 'grayscale(100%) invert(90%) contrast(1.2)' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Business Hours & Info */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="glass-card p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/30 rounded-3xl transition-colors duration-500"></div>
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bebas text-white mb-2">BUSINESS HOURS</h3>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                    <span className="text-sm font-manrope uppercase tracking-widest text-white/60">
                      {isOpen ? 'Open Now' : 'Closed'}
                    </span>
                  </div>
                </div>
                <Clock className="text-gold" size={32} />
              </div>

              <ul className="space-y-4 text-white/80 font-manrope">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Monday - Sunday</span>
                  <span>10:00 AM - 09:00 PM</span>
                </li>
              </ul>
            </div>

            <div className="glass-card p-8 rounded-3xl">
              <h3 className="text-3xl font-bebas text-white mb-4">LOCATION</h3>
              <p className="text-white/80 font-manrope leading-relaxed flex items-start gap-3">
                <MapPin className="text-gold shrink-0 mt-1" size={20} />
                <span>Jl. Flamboyan Raya, Sawah, Sanggrahan,<br/>Kec. Grogol, Kabupaten Sukoharjo,<br/>Jawa Tengah 57552</span>
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Bottom */}
      <div className="relative mt-auto pt-20 border-t border-white/10 flex flex-col items-center justify-center text-center">
        {/* Giant Text */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden flex justify-center translate-y-1/3 pointer-events-none opacity-5">
          <h1 className="text-[20vw] font-bebas text-white leading-none whitespace-nowrap select-none">IKY BARBERSHOP</h1>
        </div>

        <div className="relative z-10 pb-10 flex flex-col items-center">
          <div className="flex gap-6 mb-8">
            <a href="#" className="text-white/60 hover:text-gold transition-colors font-bebas font-bold">IG</a>
          </div>
          
          <div className="text-3xl font-bebas text-white mb-4 tracking-widest">
            IKY <span className="text-gold">BARBERSHOP</span>
          </div>
          
          <p className="text-white/40 font-manrope text-sm uppercase tracking-widest">
            &copy; {new Date().getFullYear()} IKY BARBERSHOP. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
