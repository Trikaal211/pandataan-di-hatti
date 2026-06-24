import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-[#cda250]/25 pt-20 pb-10 relative overflow-hidden">
      <div className="flex justify-center mb-12">
        <div className="flex gap-3 text-[#cda250] opacity-50">
          <span className="text-lg">🪔</span>
          <span className="text-lg">🔱</span>
          <span className="text-lg">🪔</span>
        </div>
      </div>

      <div className="container max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        {/* Brand identity */}
        <div className="flex flex-col space-y-4">
          <span className="font-['Playfair_Display'] text-xl font-semibold tracking-wider text-[#cda250]">
            PANDTTAN DI HATTI
          </span>
          <p className="text-xs text-gray-500 leading-relaxed font-['Inter'] max-w-xs mx-auto md:mx-0">
            Serving 100% pure homemade sweets since 1947 in the valleys of Hamirpur, Himachal Pradesh. Built on Brahmin rituals of cleanliness and devotion.
          </p>
          <span className="text-[9px] font-['Inter'] text-gray-600 tracking-widest uppercase">
            Estd. 1947 | Hamirpur
          </span>
        </div>

        {/* Timings */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-['Playfair_Display'] text-sm tracking-wider text-[#cda250] uppercase font-semibold">
            Hatti Timings & Contact
          </h4>
          <ul className="text-xs text-gray-400 leading-loose font-['Inter'] list-none">
            <li>Open Daily: 8:00 AM – 9:00 PM</li>
            <li>Morning Pooja Prasad: Available from 9:30 AM</li>
            <li>Mobile: +91 98765 43210</li>
            <li>Email: pure@pandttandihatti.com</li>
          </ul>
        </div>

        {/* Address */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-['Playfair_Display'] text-sm tracking-wider text-[#cda250] uppercase font-semibold">
            Our Location
          </h4>
          <p className="text-xs text-gray-400 leading-relaxed font-['Inter'] max-w-xs mx-auto md:mx-0">
            Pandttan Di Hatti,<br />
            Main Bazaar, Gandhi Chowk,<br />
            Hamirpur, Himachal Pradesh – 177001
          </p>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="text-[10px] font-['Inter'] font-semibold tracking-widest text-[#cda250] hover:text-[#f5e4bd] no-underline transition-colors mt-2"
          >
            VIEW ON MAP →
          </a>
        </div>
      </div>

      {/* Slogan & Copyright */}
      <div className="border-t border-[#cda250]/15 mt-16 pt-8 max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="font-['Playfair_Display'] text-xl text-[#cda250] tracking-wide">
          "जहाँ स्वाद में बसती है परंपरा"
        </span>
        
        <span className="text-[9px] text-gray-600 font-['Inter'] tracking-wider">
          © {new Date().getFullYear()} Pandttan Di Hatti. Made with Purity and Devotion. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};
