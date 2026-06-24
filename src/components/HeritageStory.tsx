import React from "react";
import { motion } from "framer-motion";

export const HeritageStory: React.FC = () => {
  return (
    <section id="legacy" className="section-spacing bg-[#161616]">
      <div className="container max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Straight Framed Photo */}
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-[500px]"
            >
              {/* Clean straight border frame (No skew, no tilt, no rotation) */}
              <div className="border border-[#cda250]/20 p-3 rounded-lg bg-[#0f0f0f] shadow-xl">
                <div className="relative border border-[#cda250]/40 overflow-hidden rounded bg-black aspect-[4/3]">
                  <img 
                    src="/assets/hero_background.webp" 
                    alt="Heritage shopfront in the evening" 
                    className="w-full h-full object-cover opacity-85 transition-opacity duration-300 hover:opacity-100" 
                    style={{ transform: "none" }} // Strictly straight
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4">
                    <span className="font-['Playfair_Display'] text-xs tracking-widest text-[#cda250]">
                      ORIGINAL HATTI, C. 1950s
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Historical Narrative */}
          <div className="flex flex-col justify-center max-w-xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-[#cda250] font-['Inter'] text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
            >
              Legacy Since 1947
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-['Playfair_Display'] text-3xl sm:text-4xl text-white font-normal mb-8"
            >
              पीढ़ियां बदलती रहीं, पर स्वाद और शुद्धता नहीं।
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-['Inter'] text-[#a0a0a0] text-sm sm:text-base leading-relaxed space-y-6"
            >
              <p>
                In the historic lanes of Hamirpur, Himachal Pradesh, a legacy of sweetness began in <strong>1947</strong>. Founded on Brahmin ideals of cleanliness, truthfulness, and absolute purity, <strong>Pandttan Di Hatti</strong> started as a modest storefront serving fresh sweets to local families.
              </p>
              <p>
                Our founder believed that cooking sweets is an offering to the divine. Every morning, the day begins with prayers, cleansing, and a pooja to seek blessings. We grind our own gram flour on slow stone chakkis and cook with pure Desi Ghee in heavy copper vessels.
              </p>
              
              <blockquote className="border-l-2 border-[#cda250] pl-6 py-2 my-8 bg-[#cda250]/5">
                <p className="font-['Cormorant_Garamond'] text-lg text-white italic">
                  "Generations of families have trusted our commitment to pure mountain taste. We treat our hatti not as a business, but as a shrine to sweet-making craftsmanship."
                </p>
              </blockquote>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
