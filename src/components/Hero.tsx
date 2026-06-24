import React from "react";
import { motion } from "framer-motion";

interface HeroProps {
  onScrollToMenu: () => void;
  onScrollToLegacy: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToMenu, onScrollToLegacy }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-[#0f0f0f] pt-28 pb-16 overflow-hidden">
      {/* Background Subtle Gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(205,162,80,0.04),transparent_50%)] pointer-events-none" />

      {/* Floating saffron-scented threads for aroma feel */}
      <div className="absolute top-1/2 left-[45%] w-10 h-20 z-10 pointer-events-none">
        <span className="saffron-particle" style={{ left: "10px", animationDelay: "0s" }}></span>
        <span className="saffron-particle" style={{ left: "25px", animationDelay: "1.8s", animationDuration: "7s" }}></span>
        <span className="saffron-particle" style={{ left: "40px", animationDelay: "3.5s", animationDuration: "5s" }}></span>
      </div>

      <div className="container relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Strict Typography Layout with Golden Shimmer */}
        <div className="flex flex-col justify-center text-left max-w-xl">
          
          {/* Large Golden Emblem above headings */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glow-gold mb-6 self-start"
          >
            <svg 
              width="64" 
              height="64" 
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Arch */}
              <path 
                d="M50 8 C23 23 10 50 10 90 H90 C90 50 77 23 50 8 Z" 
                stroke="#cda250" 
                strokeWidth="3.5" 
                fill="none" 
              />
              {/* Inner Arch */}
              <path 
                d="M50 16 C29 28 17 52 17 90 H83 C83 52 71 28 50 16 Z" 
                stroke="#8c6e3b" 
                strokeWidth="1.5" 
                strokeDasharray="3 3" 
                fill="none" 
              />
              {/* Diya */}
              <path 
                d="M28 68 C28 68 28 82 50 82 C72 82 72 68 72 68 H28 Z" 
                fill="#c37d45" 
                stroke="#cda250" 
                strokeWidth="2" 
              />
              {/* Flame */}
              <path 
                d="M50 42 C44 54 45 68 50 68 C55 68 56 54 50 42 Z" 
                fill="#e65c00" 
              />
              {/* Saffron drop dot */}
              <circle cx="50" cy="30" r="5" fill="#f5e4bd" />
            </svg>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-4"
          >
            <span className="font-['Inter'] text-xs font-bold tracking-[0.3em] text-[#cda250] uppercase">
              SINCE 1947 • WORLD CLASS INDIAN HERITAGE
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-1 mb-8"
          >
            <h1 className="font-['Playfair_Display'] text-3xl sm:text-4xl md:text-5xl font-normal text-[#faf9f6] leading-tight">
              शुद्धता की परंपरा,
            </h1>
            <h1 className="font-['Playfair_Display'] text-3xl sm:text-4xl md:text-5xl font-normal text-[#faf9f6] leading-tight mb-2">
              स्वाद की विरासत
            </h1>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider pt-2 shimmer-gold glow-gold">
              PANDTTAN DI HATTI
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-['Inter'] text-[#a0a0a0] text-sm sm:text-base leading-relaxed mb-10"
          >
            Experience the rich, comforting fragrance of cardamom, fresh saffron, and roasted gram flour wafting through Gandhi Chowk. Generations of trust, purity, and authentic Himachali sweets handcrafted for seventy years.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-row gap-4 flex-wrap"
          >
            <button
              onClick={onScrollToMenu}
              className="btn-gold cursor-pointer"
            >
              Explore Products
            </button>
            <button
              onClick={onScrollToLegacy}
              className="btn-border cursor-pointer"
            >
              Our Legacy
            </button>
          </motion.div>
        </div>

        {/* Right Side: Straight Static Cinematic Image in Double Gold Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-full flex justify-center items-center"
        >
          <div className="w-full double-gold-frame shadow-[0_20px_50px_rgba(0,0,0,0.7)] bg-[#161616]">
            <div className="w-full aspect-[4/3] rounded overflow-hidden">
              <img
                src="/assets/hero_besan_composition.webp"
                alt="Breathtaking composition of fresh yellow stone-ground Besan, A2 Desi Ghee laddus, and milk barfi in brass bowls"
                className="w-full h-full object-cover opacity-90 transition-opacity duration-300 hover:opacity-100"
                style={{
                  transform: "none", // Prevent any custom code rotation
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
