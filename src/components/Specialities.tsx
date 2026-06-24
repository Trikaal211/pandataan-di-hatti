import React from "react";
import { Plus, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { SWEETS_DATA } from "./Types";
import type { SweetItem } from "./Types";

interface SpecialitiesProps {
  onAddToPlate: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  addedItemIds: Record<string, number>;
  onViewDetails: (item: SweetItem) => void;
  onBuyNow: (item: SweetItem) => void;
}

export const Specialities: React.FC<SpecialitiesProps> = ({
  onAddToPlate,
  onUpdateQty,
  addedItemIds,
  onViewDetails,
  onBuyNow,
}) => {
  return (
    <section id="menu" className="section-spacing bg-[#0f0f0f]">
      <div className="container max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-left max-w-2xl mb-12">
          <span className="text-[#cda250] font-['Inter'] text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
            Our Menu
          </span>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#faf9f6] font-normal mb-6">
            Famous Specialities
          </h2>
          <p className="text-[#a0a0a0] font-['Inter'] text-sm sm:text-base leading-relaxed">
            Handcrafted with 100% pure ingredients, cow Desi Ghee, and recipes passed down through generations.
          </p>
        </div>

        {/* Sensory Aroma Banner (Smell of Sweets) */}
        <div className="relative p-8 md:p-12 border border-[#cda250]/20 rounded-2xl bg-[#161616] mb-16 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          
          {/* Floating saffron particles for this banner */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <span className="saffron-particle" style={{ left: "15%", top: "80px", animationDelay: "0.2s" }}></span>
            <span className="saffron-particle" style={{ left: "45%", top: "70px", animationDelay: "1.2s", animationDuration: "5s" }}></span>
            <span className="saffron-particle" style={{ left: "80%", top: "90px", animationDelay: "2.5s", animationDuration: "7s" }}></span>
          </div>

          <div className="relative z-10 max-w-2xl text-left">
            <span className="font-['Cormorant_Garamond'] text-[#cda250] text-xl italic block mb-3">
              Aromatic Heritage of Hamirpur
            </span>
            <h3 className="font-['Playfair_Display'] text-xl md:text-2xl text-white font-normal mb-4">
              Breathe in the Purity
            </h3>
            <p className="font-['Inter'] text-xs sm:text-sm text-[#a0a0a0] leading-relaxed">
              Close your eyes and breathe in the rich, comforting fragrance of cardamom, fresh saffron strands, and slowly roasted gram flour frying in warm A2 Desi Ghee that wafts from our kitchen daily. The warm, sweet steam of bubbling cardamom syrup and handmade khoya will make you crave the authentic taste of tradition instantly.
            </p>
          </div>

          <div className="relative z-10 shrink-0 flex items-center justify-center p-4 border border-[#cda250]/30 rounded-full bg-black/50 text-[#cda250] glow-gold">
            <span className="text-2xl select-none">🪔</span>
          </div>
        </div>

        {/* Clean Balanced Grid Layout (Rolex/Apple Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {SWEETS_DATA.map((item) => {
            const addedCount = addedItemIds[item.id] || 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="luxury-card group"
              >
                {/* Photo frame - No rotation */}
                <div className="relative aspect-[4/3] overflow-hidden bg-black border-b border-[#cda250]/10">
                  <span className="absolute top-4 left-4 bg-black/85 border border-[#cda250]/20 text-[#cda250] font-['Inter'] text-[9px] font-semibold tracking-widest px-3 py-1 uppercase z-20">
                    {item.tag}
                  </span>

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ transform: "none" }} // Ensure straight static display
                  />

                  {/* Clean static layout button */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <button
                      onClick={() => onViewDetails(item)}
                      className="p-3 bg-[#cda250] text-[#0f0f0f] rounded-full hover:bg-[#f5e4bd] transition-colors duration-300 shadow-md cursor-pointer"
                      title="View Specialty Details"
                    >
                      <Eye size={18} />
                    </button>
                  </div>
                </div>

                {/* Typography info - No overlap */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-['Playfair_Display'] text-xl text-[#faf9f6] mb-3">
                      {item.name}
                    </h3>
                    <p className="text-[#a0a0a0] text-xs sm:text-sm font-['Inter'] leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Price & Action */}
                  <div className="flex flex-col gap-4 pt-4 border-t border-[#cda250]/15">
                    {/* Price and Plus/Minus controls */}
                    <div className="flex items-center justify-between">
                      <span className="font-['Playfair_Display'] text-lg text-[#cda250] font-semibold">
                        {item.price}
                      </span>

                      {addedCount > 0 ? (
                        <div className="flex items-center border border-[#cda250]/30 rounded-sm overflow-hidden bg-black/40">
                          <button
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="px-2.5 py-1 bg-transparent text-[#cda250] hover:bg-[#cda250] hover:text-black transition-colors cursor-pointer text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="px-3 text-xs text-white font-['Inter'] font-semibold">{addedCount} kg</span>
                          <button
                            onClick={() => onAddToPlate(item.id)}
                            className="px-2.5 py-1 bg-transparent text-[#cda250] hover:bg-[#cda250] hover:text-black transition-colors cursor-pointer text-xs font-bold"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddToPlate(item.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-['Inter'] font-semibold tracking-wider border border-[#cda250]/40 text-[#cda250] hover:bg-[#cda250] hover:text-black transition-all cursor-pointer"
                        >
                          <Plus size={13} />
                          <span>ADD TO PLATE</span>
                        </button>
                      )}
                    </div>

                    {/* Buy Now Button */}
                    <button
                      onClick={() => onBuyNow(item)}
                      className="w-full btn-gold py-2.5 text-xs font-semibold tracking-widest cursor-pointer text-center"
                    >
                      BUY NOW
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
