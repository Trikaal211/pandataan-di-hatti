import React from "react";
import { X, ShoppingBag, Leaf, Sparkles, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { SweetItem } from "./Types";

interface SpecialtyModalProps {
  item: SweetItem | null;
  onClose: () => void;
  onAddToPlate: (id: string) => void;
  onBuyNow: (item: SweetItem) => void;
  addedCount: number;
}

export const SpecialtyModal: React.FC<SpecialtyModalProps> = ({
  item,
  onClose,
  onAddToPlate,
  onBuyNow,
  addedCount,
}) => {
  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 overlay-blur"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 15 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-full max-w-4xl bg-[#161616] border border-[#cda250]/20 rounded-lg shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden z-10 grid grid-cols-1 md:grid-cols-12"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2 bg-black/80 hover:bg-[#cda250]/20 border border-[#cda250]/30 text-[#cda250] hover:text-[#faf9f6] rounded-sm transition-all duration-300 cursor-pointer"
          >
            <X size={16} />
          </button>

          {/* Left Side: Image display (No rotation) */}
          <div className="md:col-span-5 relative h-[250px] md:h-full bg-black flex items-center justify-center">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover opacity-85"
              style={{ transform: "none" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black via-transparent to-transparent md:to-black/35" />
            
            {/* Tag details */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
              <span className="bg-[#cda250] text-black font-['Inter'] text-[9px] font-bold tracking-[0.2em] px-3 py-1 uppercase self-start rounded-sm">
                {item.tag}
              </span>
              <h2 className="font-['Playfair_Display'] text-2xl text-white font-normal leading-tight">
                {item.name}
              </h2>
            </div>
          </div>

          {/* Right Side: Heritage Details & Description */}
          <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div>
              {/* Header Slogan */}
              <div className="mb-4">
                <span className="font-['Cormorant_Garamond'] text-[#cda250] italic text-xl">
                  स्वाद में बसी परंपरा
                </span>
                <div className="h-[1px] w-12 bg-[#cda250]/30 mt-1" />
              </div>

              {/* Description Paragraph */}
              <div className="font-['Inter'] text-[#a0a0a0] leading-relaxed text-sm space-y-4 mb-6">
                <p>{item.details}</p>
                <p className="font-['Cormorant_Garamond'] text-[#faf9f6]/95 text-base italic">
                  "Every batch is crafted with traditional Brahmin purity using fresh raw ingredients."
                </p>
              </div>

              {/* Purity Indicator Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3 p-3 bg-white/5 border border-[#cda250]/10 rounded-sm">
                  <Leaf className="text-[#cda250] shrink-0" size={16} />
                  <div className="flex flex-col">
                    <span className="font-['Inter'] text-[9px] text-gray-500 uppercase tracking-wider">Purity</span>
                    <span className="font-['Playfair_Display'] text-xs text-white">100% cow Ghee</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-white/5 border border-[#cda250]/10 rounded-sm">
                  <Sparkles className="text-[#cda250] shrink-0" size={16} />
                  <div className="flex flex-col">
                    <span className="font-['Inter'] text-[9px] text-gray-500 uppercase tracking-wider">Methods</span>
                    <span className="font-['Playfair_Display'] text-xs text-white">Traditional chakki</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-white/5 border border-[#cda250]/10 rounded-sm">
                  <Heart className="text-[#cda250] shrink-0" size={16} />
                  <div className="flex flex-col">
                    <span className="font-['Inter'] text-[9px] text-gray-500 uppercase tracking-wider">Preservatives</span>
                    <span className="font-['Playfair_Display'] text-xs text-white">Zero chemicals</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-white/5 border border-[#cda250]/10 rounded-sm">
                  <span className="text-[#cda250] shrink-0 font-['Playfair_Display'] text-sm">ॐ</span>
                  <div className="flex flex-col">
                    <span className="font-['Inter'] text-[9px] text-gray-500 uppercase tracking-wider">Authentic</span>
                    <span className="font-['Playfair_Display'] text-xs text-white">Estd. 1947 recipe</span>
                  </div>
                </div>
              </div>

              {/* Ingredients List */}
              <div className="border-t border-[#cda250]/15 pt-6 mb-6">
                <h4 className="font-['Playfair_Display'] text-sm tracking-wider text-[#cda250] mb-2">
                  Sacred Ingredients
                </h4>
                <p className="text-xs text-gray-400 font-['Inter'] leading-relaxed">
                  Superfine ground dal besan, premium cow butterfat ghee, organic cardamom seed pods, whole almonds, pistachios, cane sugar, and edible silver leaf (vark).
                </p>
              </div>
            </div>

            {/* Price & Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#cda250]/15">
              <div className="flex flex-col">
                <span className="font-['Inter'] text-[10px] text-gray-500 uppercase tracking-wider">Estimated Price</span>
                <span className="font-['Playfair_Display'] text-2xl text-[#cda250] font-semibold">
                  {item.price}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => onAddToPlate(item.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-sm text-xs font-['Inter'] font-semibold tracking-wider border cursor-pointer transition-all duration-300 ${
                    addedCount > 0
                      ? "bg-[#cda250]/10 border-[#cda250] text-[#cda250]"
                      : "bg-transparent border-[#cda250] text-[#cda250] hover:bg-[#cda250]/5"
                  }`}
                >
                  <ShoppingBag size={14} />
                  <span>
                    {addedCount > 0 ? `ADDED (${addedCount} kg)` : "ADD TO PLATE"}
                  </span>
                </button>

                <button
                  onClick={() => onBuyNow(item)}
                  className="btn-gold px-5 py-3 text-xs font-semibold tracking-wider cursor-pointer"
                >
                  BUY NOW
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
