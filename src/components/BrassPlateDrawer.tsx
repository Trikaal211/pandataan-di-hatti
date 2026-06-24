import React, { useState } from "react";
import { X, Trash2, Plus, Minus, Send, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SWEETS_DATA } from "./Types";
import type { SweetItem } from "./Types";

interface BrassPlateDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  plateItems: Record<string, number>;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearPlate: () => void;
}

export const BrassPlateDrawer: React.FC<BrassPlateDrawerProps> = ({
  isOpen,
  onClose,
  plateItems,
  onUpdateQty,
  onRemoveItem,
  onClearPlate,
}) => {
  const [userName, setUserName] = useState("");
  const [userNote, setUserNote] = useState("");

  const itemsList = Object.entries(plateItems)
    .map(([id, qty]) => {
      const item = SWEETS_DATA.find((s) => s.id === id);
      return item ? { item, qty } : null;
    })
    .filter(Boolean) as { item: SweetItem; qty: number }[];

  const totalPrice = itemsList.reduce((sum, current) => {
    return sum + current.item.priceNum * current.qty;
  }, 0);

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemsList.length === 0) return;

    const phoneNumber = "919876543210"; // Placeholder shop WhatsApp number
    
    // Construct pre-filled message
    let message = "Namaste Pandttan Di Hatti! 🙏\n";
    message += "I would like to place an order inquiry for the following sweets from Hamirpur:\n\n";

    itemsList.forEach(({ item, qty }) => {
      message += `• ${qty} kg x ${item.name} (${item.price})\n`;
    });

    message += `\nEstimated Value: ₹${totalPrice}\n\n`;
    message += `Inquirer Name: ${userName || "Valued Customer"}\n`;
    if (userNote.trim()) {
      message += `Special Request/Devotion Note: ${userNote}\n`;
    }
    message += "\nPlease let me know the availability, payment terms, and pickup/delivery options. Jai Sri Ram! 🪔";

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open in new tab
    window.open(whatsappUrl, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Blur Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 overlay-blur"
          />

          {/* Drawer Container */}
          {/* Drawer Container */}
          <div className="cart-drawer-container">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-screen max-w-md"
            >
              <div className="cart-drawer-inner">
                
                {/* Drawer Header */}
                <div className="p-6 border-b flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[#cda250]">
                    <ShoppingBag size={18} />
                    <span className="font-['Playfair_Display'] text-lg font-semibold tracking-wider">
                      BRASS THALI
                    </span>
                  </div>
                  <button
                    onClick={onClose}
                    className="cart-close-btn"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Items List */}
                <div className="flex-grow overflow-y-auto p-6 space-y-6">
                  {itemsList.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center px-4 space-y-4">
                      <div className="w-16 h-16 rounded-full border border-dashed border-[#cda250]/30 flex items-center justify-center text-[#cda250]/50 mb-2">
                        <ShoppingBag size={20} />
                      </div>
                      <h4 className="font-['Playfair_Display'] text-lg text-white">Your Plate is Empty</h4>
                      <p className="text-xs text-gray-500 max-w-xs font-['Inter'] leading-relaxed">
                        Explore our famous specialties and add fresh Desi Ghee laddus and barfis to your thali.
                      </p>
                      <button
                        onClick={onClose}
                        className="btn-border text-xs py-2 px-6 mt-4 cursor-pointer"
                      >
                        Browse Sweets
                      </button>
                    </div>
                  ) : (
                    itemsList.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="cart-item-card"
                      >
                        {/* Sweet Mini Thumbnail */}
                        <div className="cart-item-img-wrapper">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-grow flex flex-col justify-between">
                          <div>
                            <h4 className="cart-item-title">
                              {item.name}
                            </h4>
                            <span className="cart-item-price">
                              {item.price}
                            </span>
                          </div>

                          {/* Quantity & Delete Controls */}
                          <div className="flex items-center justify-between mt-3">
                            <div className="cart-qty-wrapper">
                              <button
                                onClick={() => onUpdateQty(item.id, -1)}
                                className="cart-qty-btn"
                              >
                                <Minus size={9} />
                              </button>
                              <span className="cart-qty-text">{qty} kg</span>
                              <button
                                onClick={() => onUpdateQty(item.id, 1)}
                                className="cart-qty-btn"
                              >
                                <Plus size={9} />
                              </button>
                            </div>

                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-gray-500 hover:text-red-500 transition-colors p-1 cursor-pointer"
                              title="Remove Sweet"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer Form & Submit */}
                {itemsList.length > 0 && (
                  <div className="p-6 border-t border-[#cda250]/20 bg-black/30 space-y-6">
                    {/* Totals */}
                    <div className="flex items-center justify-between">
                      <span className="font-['Inter'] text-xs tracking-wider text-gray-500 font-semibold">
                        TOTAL ESTIMATED:
                      </span>
                      <span className="font-['Playfair_Display'] text-2xl text-[#cda250] font-bold">
                        ₹{totalPrice}
                      </span>
                    </div>

                    {/* Inquiry Form details */}
                    <form onSubmit={handleSendWhatsApp} className="space-y-4">
                      <div>
                        <label className="cart-label">
                          YOUR NAME *
                        </label>
                        <input
                          type="text"
                          required
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          placeholder="e.g. Ramesh Sharma"
                          className="cart-input"
                        />
                      </div>

                      <div>
                        <label className="cart-label">
                          SPECIAL INSTRUCTION (e.g. Less Sweet)
                        </label>
                        <textarea
                          rows={2}
                          value={userNote}
                          onChange={(e) => setUserNote(e.target.value)}
                          placeholder="e.g. Wrap in brass-themed boxes..."
                          className="cart-input resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full btn-gold py-3 flex items-center justify-center gap-2 cursor-pointer mt-4"
                      >
                        <Send size={14} />
                        <span>SEND WHATSAPP INQUIRY</span>
                      </button>

                      <button
                        type="button"
                        onClick={onClearPlate}
                        className="w-full bg-transparent hover:bg-white/5 text-[9px] text-gray-600 hover:text-gray-400 font-['Inter'] py-1 text-center cursor-pointer transition-colors"
                      >
                        CLEAR THALI
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
