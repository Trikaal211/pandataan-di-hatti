import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { HeritageStory } from "./components/HeritageStory";
import { Specialities } from "./components/Specialities";
import { SpecialtyModal } from "./components/SpecialtyModal";
import { BrahminHeritage } from "./components/BrahminHeritage";
import { PurityPromise } from "./components/PurityPromise";
import { HamirpurPride } from "./components/HamirpurPride";
import { OwnerLegacy } from "./components/OwnerLegacy";
import { Testimonials } from "./components/Testimonials";
import { BrassPlateDrawer } from "./components/BrassPlateDrawer";
import { Footer } from "./components/Footer";
import { FiligreeDivider } from "./components/FiligreeDivider";
import type { SweetItem } from "./components/Types";

function App() {
  // Plate (Cart) State: record of sweetId -> quantity in kg
  const [plateItems, setPlateItems] = useState<Record<string, number>>({});
  const [isPlateOpen, setIsPlateOpen] = useState(false);
  
  // Selected Sweet Details Modal State
  const [activeSpecialty, setActiveSpecialty] = useState<SweetItem | null>(null);
  
  // Sound effects toggle state (temple bell)
  const [isSoundOn, setIsSoundOn] = useState(true);

  // Toast Notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  const triggerToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleBuyNow = (item: SweetItem) => {
    // Add item if not present
    setPlateItems((prev) => {
      if (prev[item.id]) return prev;
      return {
        ...prev,
        [item.id]: 1,
      };
    });

    // Close details modal
    setActiveSpecialty(null);

    const phoneNumber = "919876543210";
    let message = `Namaste Pandttan Di Hatti! 🙏\n`;
    message += `I want to instantly buy this specialty sweet:\n`;
    message += `• 1 kg x ${item.name} (${item.price})\n\n`;
    message += `Please confirm availability and pickup times. Jai Sri Ram! 🪔`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Trigger toast check
    triggerToast(`${item.name} ordered. Opening WhatsApp checkout...`);

    // Open WhatsApp
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 1200);
  };

  // Cart operations
  const handleAddToPlate = (id: string) => {
    setPlateItems((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setPlateItems((prev) => {
      const currentQty = prev[id] || 0;
      const nextQty = currentQty + delta;
      
      if (nextQty <= 0) {
        const nextState = { ...prev };
        delete nextState[id];
        return nextState;
      }
      
      return {
        ...prev,
        [id]: nextQty,
      };
    });
  };

  const handleRemoveItem = (id: string) => {
    setPlateItems((prev) => {
      const nextState = { ...prev };
      delete nextState[id];
      return nextState;
    });
  };

  const handleClearPlate = () => {
    setPlateItems({});
  };

  const plateCount = Object.values(plateItems).reduce((sum, qty) => sum + qty, 0);

  // Scrolling utility functions
  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToLegacy = () => {
    document.getElementById("legacy")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#faf9f6]">
      {/* Floating Header Navbar */}
      <Navbar
        plateCount={plateCount}
        onOpenPlate={() => setIsPlateOpen(true)}
        isSoundOn={isSoundOn}
        onToggleSound={() => setIsSoundOn(!isSoundOn)}
      />

      {/* Hero Section */}
      <Hero
        onScrollToMenu={scrollToMenu}
        onScrollToLegacy={scrollToLegacy}
      />

      <FiligreeDivider />

      {/* Heritage Story Section */}
      <HeritageStory />

      <FiligreeDivider />

      {/* Specialties Section */}
      <Specialities
        onAddToPlate={handleAddToPlate}
        onUpdateQty={handleUpdateQty}
        addedItemIds={plateItems}
        onViewDetails={(item) => setActiveSpecialty(item)}
        onBuyNow={handleBuyNow}
      />

      <FiligreeDivider />

      {/* Brahmin Heritage & Rituals Section */}
      <BrahminHeritage isSoundOn={isSoundOn} />

      <FiligreeDivider />

      {/* Purity Promise Badges */}
      <PurityPromise />

      <FiligreeDivider />

      {/* Hamirpur Pride Parallax */}
      <HamirpurPride />

      <FiligreeDivider />

      {/* Owner Profile & Story */}
      <OwnerLegacy />

      <FiligreeDivider />

      {/* Testimonials (Letters Style) */}
      <Testimonials />

      {/* Footer Details */}
      <Footer />

      {/* Plate Cart Drawer Overlay */}
      <BrassPlateDrawer
        isOpen={isPlateOpen}
        onClose={() => setIsPlateOpen(false)}
        plateItems={plateItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearPlate={handleClearPlate}
      />

      {/* Sweet Detail Dialog Modal */}
      {activeSpecialty && (
        <SpecialtyModal
          item={activeSpecialty}
          onClose={() => setActiveSpecialty(null)}
          onAddToPlate={handleAddToPlate}
          onBuyNow={handleBuyNow}
          addedCount={plateItems[activeSpecialty.id] || 0}
        />
      )}

      {/* Toast Notification popup */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded border border-[#cda250] bg-[#161616] shadow-[0_15px_45px_rgba(0,0,0,0.8)] text-[#cda250] font-['Inter'] text-sm"
            style={{ minWidth: "300px" }}
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#cda250] text-[#0f0f0f] font-bold text-xs select-none">
              ✓
            </div>
            <div className="flex flex-col text-left">
              <span className="font-semibold text-white">Item Ordered Successfully!</span>
              <span className="text-xs text-gray-400">{toastMessage}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
