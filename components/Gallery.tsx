"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

const galleryImages = [
  "/galery/hasil1.png",
  "/galery/hasil2.png",
  "/galery/hasil3.png",
  "/galery/hasil4.png",
  "/galery/hasil5.png",
  "/galery/hasil6.png",
  "/galery/hasil7.png",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 mb-16 text-center">
        <h2 className="text-6xl md:text-8xl font-bebas text-white mb-4">THE <span className="text-gold">GALLERY</span></h2>
        <p className="text-white/60 uppercase tracking-widest text-sm">Transformations & Masterpieces</p>
      </div>

      <div className="w-full relative">
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 20,
            stretch: 0,
            depth: 200,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={true}
          modules={[EffectCoverflow, Autoplay, Pagination]}
          className="w-full max-w-5xl mx-auto py-10"
        >
          {galleryImages.map((src, index) => (
            <SwiperSlide key={index} className="w-[300px] md:w-[400px] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-white/10">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${src})` }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
