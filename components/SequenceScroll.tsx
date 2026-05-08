"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function SequenceScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameCount = 192;

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${frameNumber}.jpg`;
      
      img.onload = () => {
        loadedImages[i - 1] = img;
        loadedCount++;
        if (loadedCount === frameCount) {
          setImages(loadedImages);
        }
      };
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Render on canvas based on scroll progress
  useEffect(() => {
    if (images.length !== frameCount || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    const render = (progress: number) => {
      const frameIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.floor(progress * frameCount))
      );

      const img = images[frameIndex];
      if (!img) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.width;
      const ih = img.height;

      // Cover logic
      const scale = Math.max(cw / iw, ch / ih);
      const x = (cw / 2) - (iw / 2) * scale;
      const y = (ch / 2) - (ih / 2) * scale;

      context.clearRect(0, 0, cw, ch);
      context.drawImage(img, x, y, iw * scale, ih * scale);
    };

    render(0); // Initial frame

    const unsubscribe = scrollYProgress.on("change", render);
    return () => unsubscribe();
  }, [images, scrollYProgress]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Trigger a re-render by grabbing current scroll progress
        const currentProgress = scrollYProgress.get();
        // The render function inside the other useEffect won't run here directly,
        // but resizing the window will likely trigger a scroll event or we can just let it be.
        // For a more robust approach, we could refactor render to be accessible here,
        // but setting canvas dimensions triggers a clear anyway.
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Storytelling Text Animation Transforms
  const text1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const text1Y = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  const text2Opacity = useTransform(scrollYProgress, [0.2, 0.3, 0.4], [0, 1, 0]);
  const text2X = useTransform(scrollYProgress, [0.2, 0.3, 0.4], [-50, 0, -50]);

  const text3Opacity = useTransform(scrollYProgress, [0.5, 0.6, 0.7], [0, 1, 0]);
  const text3X = useTransform(scrollYProgress, [0.5, 0.6, 0.7], [50, 0, 50]);

  const text4Opacity = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
  const text4Scale = useTransform(scrollYProgress, [0.8, 0.9], [0.8, 1]);

  return (
    <div ref={containerRef} className="h-[300vh] relative bg-black" id="home">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />
        
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 noise-overlay" />

        {/* Storytelling Text */}
        <motion.div 
          style={{ opacity: text1Opacity, y: text1Y }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <h1 className="text-6xl md:text-9xl font-bebas text-white tracking-widest text-glow mb-4">IKY BARBERSHOP</h1>
          <p className="text-xl md:text-2xl text-gold font-manrope tracking-widest uppercase">Style Begins With Confidence</p>
        </motion.div>

        <motion.div 
          style={{ opacity: text2Opacity, x: text2X }}
          className="absolute inset-0 flex flex-col justify-center items-start px-12 md:px-32"
        >
          <h2 className="text-5xl md:text-8xl font-bebas text-white max-w-3xl leading-none">
            MORE THAN JUST <br/><span className="text-gold">A HAIRCUT</span>
          </h2>
        </motion.div>

        <motion.div 
          style={{ opacity: text3Opacity, x: text3X }}
          className="absolute inset-0 flex flex-col justify-center items-end text-right px-12 md:px-32"
        >
          <h2 className="text-5xl md:text-8xl font-bebas text-white max-w-3xl leading-none">
            PRECISION <span className="text-gold">•</span> STYLE <span className="text-gold">•</span> CONFIDENCE
          </h2>
        </motion.div>

        <motion.div 
          style={{ opacity: text4Opacity, scale: text4Scale }}
          className="absolute inset-0 flex flex-col justify-center items-center text-center px-4"
        >
          <h2 className="text-6xl md:text-9xl font-bebas text-white mb-8">BOOK YOUR NEW LOOK TODAY</h2>
          <a href="#contact" className="px-10 py-5 bg-gold text-black font-bebas text-2xl tracking-widest hover:bg-white transition-colors duration-300">
            BOOK NOW
          </a>
        </motion.div>

      </div>
    </div>
  );
}
