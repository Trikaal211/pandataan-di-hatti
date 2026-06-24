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
      <div className="modal-overlay">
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
          className="modal-inner"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="modal-close-btn"
          >
            <X size={18} />
          </button>

          {/* Left Side: Image display (No rotation) */}
          <div className="modal-image-col">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover opacity-85"
              style={{ transform: "none" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black via-transparent to-transparent md:to-black/35" />
            
            {/* Tag details */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
              <span className="modal-tag">
                {item.tag}
              </span>
              <h2 className="font-['Playfair_Display'] text-2xl text-white font-normal leading-tight">
                {item.name}
              </h2>
            </div>
          </div>

          {/* Right Side: Heritage Details & Description */}
          <div className="modal-details-col">
            <div>
              {/* Header Slogan */}
              <div className="mb-4">
                <span className="serif-sub text-lg">
                  स्वाद में बसी परंपरा
                </span>
                <div className="h-[1px] w-12 bg-[#cda250]/30 mt-1" />
              </div>

              {/* Description Paragraph */}
              <div className="modal-desc space-y-4 mb-6">
                <p>{item.details}</p>
                <p className="font-['Cormorant_Garamond'] text-[#faf9f6]/95 text-base italic">
                  "Every batch is crafted with traditional Brahmin purity using fresh raw ingredients."
                </p>
              </div>

              {/* Purity Indicator Grid */}
              <div className="modal-grid">
                <div className="modal-indicator-card">
                  <Leaf className="text-[#cda250] shrink-0" size={16} />
                  <div className="flex flex-col">
                    <span className="modal-indicator-label">Purity</span>
                    <span className="modal-indicator-val">100% cow Ghee</span>
                  </div>
                </div>

                <div className="modal-indicator-card">
                  <Sparkles className="text-[#cda250] shrink-0" size={16} />
                  <div className="flex flex-col">
                    <span className="modal-indicator-label">Methods</span>
                    <span className="modal-indicator-val">Traditional chakki</span>
                  </div>
                </div>

                <div className="modal-indicator-card">
                  <Heart className="text-[#cda250] shrink-0" size={16} />
                  <div className="flex flex-col">
                    <span className="modal-indicator-label">Preservatives</span>
                    <span className="modal-indicator-val">Zero chemicals</span>
                  </div>
                </div>

                <div className="modal-indicator-card">
                  <span className="text-[#cda250] shrink-0 font-['Playfair_Display'] text-sm">ॐ</span>
                  <div className="flex flex-col">
                    <span className="modal-indicator-label">Authentic</span>
                    <span className="modal-indicator-val">Estd. 1947 recipe</span>
                  </div>
                </div>
              </div>

              {/* Ingredients List */}
              <div className="border-t border-[#cda250]/15 pt-6 mb-6">
                <h4 className="modal-section-title">
                  Sacred Ingredients
                </h4>
                <p className="modal-section-text">
                  Superfine ground dal besan, premium cow butterfat ghee, organic cardamom seed pods, whole almonds, pistachios, cane sugar, and edible silver leaf (vark).
                </p>
              </div>
            </div>

            {/* Price & Action */}
            <div className="modal-footer">
              <div className="flex flex-col">
                <span className="modal-indicator-label">Estimated Price</span>
                <span className="font-['Playfair_Display'] text-2xl text-[#cda250] font-semibold">
                  {item.price}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => onAddToPlate(item.id)}
                  className={`btn-add-plate ${addedCount > 0 ? "added" : ""}`}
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
