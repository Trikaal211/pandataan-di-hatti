import React from "react";
import { Bell, BellOff, ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  plateCount: number;
  onOpenPlate: () => void;
  isSoundOn: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  plateCount,
  onOpenPlate,
  isSoundOn,
  onToggleSound,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { name: "Our Legacy", href: "#legacy" },
    { name: "Sweets Menu", href: "#menu" },
    { name: "Brahmin Traditions", href: "#rituals" },
    { name: "Purity Promise", href: "#purity" },
    { name: "Hamirpur Pride", href: "#pride" },
  ];

  return (
    <nav className="navbar">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        
        {/* Brand Name & SVG Logo - Rolex Style */}
        <a href="#" className="flex items-center gap-3 no-underline group">
          {/* Detailed Golden Temple Arch & Diya Logo */}
          <div className="glow-gold flex items-center justify-center shrink-0">
            <svg 
              width="36" 
              height="36" 
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-500 group-hover:scale-105"
            >
              {/* Outer Golden Arch */}
              <path 
                d="M50 10 C28 25 15 50 15 90 H85 C85 50 72 25 50 10 Z" 
                stroke="#cda250" 
                strokeWidth="4" 
                fill="rgba(22, 22, 22, 0.6)" 
              />
              {/* Inner Dotted Arch */}
              <path 
                d="M50 18 C32 30 22 52 22 90 H78 C78 52 68 30 50 18 Z" 
                stroke="#8c6e3b" 
                strokeWidth="2" 
                strokeDasharray="4 4" 
                fill="none" 
              />
              {/* Copper Diya Base */}
              <path 
                d="M32 70 C32 70 32 82 50 82 C68 82 68 70 68 70 H32 Z" 
                fill="#c37d45" 
                stroke="#cda250" 
                strokeWidth="2" 
              />
              {/* Diya Flame */}
              <path 
                d="M50 48 C45 58 46 70 50 70 C54 70 55 58 50 48 Z" 
                fill="#e65c00" 
              />
              {/* Sacred Dot */}
              <circle cx="50" cy="34" r="4.5" fill="#f5e4bd" />
            </svg>
          </div>

          <div className="flex flex-col text-left">
            <span className="font-['Playfair_Display'] text-lg md:text-xl font-semibold tracking-wider text-[#cda250] shimmer-gold group-hover:text-[#f5e4bd] transition-colors duration-300">
              PANDTTAN DI HATTI
            </span>
            <span className="text-[9px] font-['Inter'] tracking-[0.25em] text-gray-500 uppercase">
              ESTD. 1947
            </span>
          </div>
        </a>

        {/* Desktop Menu - Inter fonts */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="desktop-menu-link"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            className="nav-icon-btn"
            title={isSoundOn ? "Mute Ambient" : "Enable Ambient"}
          >
            {isSoundOn ? <Bell size={16} /> : <BellOff size={16} />}
          </button>

          {/* Brass Plate Cart Trigger */}
          <button
            onClick={onOpenPlate}
            className="nav-cart-btn"
          >
            <ShoppingBag size={16} />
            <span className="nav-cart-text">
              BRASS PLATE
            </span>
            <AnimatePresence>
              {plateCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="nav-cart-badge"
                >
                  {plateCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="mobile-toggle-btn"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mobile-menu-drawer"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="mobile-menu-link"
              >
                {item.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
