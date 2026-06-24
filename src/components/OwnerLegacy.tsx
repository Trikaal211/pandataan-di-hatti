import React from "react";
import { motion } from "framer-motion";

export const OwnerLegacy: React.FC = () => {
  return (
    <section className="section-spacing bg-[#161616]">
      <div className="container max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Owner Letter */}
          <div className="lg:col-span-7 flex flex-col justify-center max-w-2xl text-left">
            <span className="text-[#cda250] font-['Inter'] text-xs font-semibold tracking-[0.25em] uppercase mb-4 block">
              The Owner's Story
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-white font-normal mb-8">
              Serving purity with pride since generations.
            </h2>
            <div className="h-[1px] w-20 bg-[#cda250]/30 my-6" />

            <div className="font-['Inter'] text-[#a0a0a0] text-sm sm:text-base leading-relaxed space-y-6">
              <p>
                "Pranam. I am Pandit Ram Prasad Sharma. My father opened our first wooden sweet counter in the summer of 1947. He instilled in me the basic code of Brahmin food preparation: food is an act of pure offering. If the ingredients are pure, and the heart is devoted, the taste becomes legendary."
              </p>
              <p>
                "Every morning, I stand in the kitchen to check the roasting of the chana dal and smell the aroma of the A2 cow ghee. While others modernise and use automated machines, we choose to roll each laddu by hand.Purity requires human devotion, and that is a code we will never break."
              </p>

              {/* Signature */}
              <div className="pt-6">
                <span className="font-['Playfair_Display'] text-base text-[#cda250] block font-semibold">
                  Pandit Ram Prasad Sharma
                </span>
                <span className="text-[10px] text-gray-500 font-['Inter'] tracking-widest uppercase">
                  Second Generation Owner, Hamirpur
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Owner Portrait (No rotation, straight frame) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-[360px]"
            >
              <div className="border border-[#cda250]/20 p-3 rounded-lg bg-[#0f0f0f] shadow-xl">
                <div className="relative border border-[#cda250]/40 overflow-hidden rounded bg-black aspect-[4/5]">
                  <img 
                    src="/assets/respected_owner.webp" 
                    alt="Pandit Ram Prasad Sharma standing inside the shop" 
                    className="w-full h-full object-cover opacity-90 transition-opacity duration-300 hover:opacity-100" 
                    style={{ transform: "none" }} // Strictly straight
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Fine text overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border-t border-[#cda250]/25 pt-3">
                    <span className="font-['Playfair_Display'] text-xs text-[#faf9f6]">
                      Pandit Ram Prasad Sharma
                    </span>
                    <span className="text-[9px] font-['Inter'] tracking-widest text-[#cda250] uppercase">
                      Hamirpur
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
