import React from "react";
import { motion } from "framer-motion";

export const HamirpurPride: React.FC = () => {
  return (
    <section id="pride" className="relative section-spacing min-h-[60vh] flex items-center justify-center bg-black overflow-hidden">
      {/* Background Image - Clean and Straight */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 scale-100"
        style={{ 
          backgroundImage: "url('/assets/hamirpur_mountains.webp')",
          transform: "none",
        }}
      />
      {/* Heavy dark gradient overlay for Apple-like high contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f] via-black/80 to-[#0f0f0f] z-10" />

      <div className="container relative z-20 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto py-16 px-6 sm:px-12 border border-[#cda250]/20 bg-[#0f0f0f]/95 rounded-lg shadow-2xl"
        >
          <span className="text-[#cda250] font-['Inter'] text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">
            Hamirpur Pride
          </span>
          <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-white font-normal mb-8">
            Mountains and Himachali Culture
          </h2>
          
          <div className="h-[1px] w-20 bg-[#cda250]/30 mx-auto mb-8" />
          
          <div className="font-['Inter'] text-[#a0a0a0] text-sm sm:text-base leading-relaxed space-y-6">
            <p>
              Nestled under the shadows of the majestic Dhauladhar mountains, Hamirpur is a land of rich cultural traditions, clean pine valleys, and morning mist. The purity of this high-altitude environment shapes our recipes.
            </p>
            <p>
              We use fresh milk sourced from local village cattle, pure mountain spring waters, and orchard-sourced nuts. Pandttan Di Hatti has grown together with Hamirpur since 1947, remaining an iconic symbol of Himachali hospitality.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
