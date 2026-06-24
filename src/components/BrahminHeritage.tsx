import React, { useState } from "react";
import { motion } from "framer-motion";

interface BrahminHeritageProps {
  isSoundOn: boolean;
}

export const BrahminHeritage: React.FC<BrahminHeritageProps> = ({ isSoundOn }) => {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [bellRung, setBellRung] = useState(false);

  const playSynthesizedBell = () => {
    if (!isSoundOn) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      // Solid heavy brass bell synthesis
      const overtones = [
        { ratio: 1.00, gain: 0.25, decay: 3.5, wave: "sine" },
        { ratio: 2.00, gain: 0.15, decay: 2.2, wave: "sine" },
        { ratio: 2.41, gain: 0.12, decay: 1.8, wave: "triangle" }, // Minor third
        { ratio: 3.02, gain: 0.08, decay: 1.2, wave: "sine" },
        { ratio: 4.05, gain: 0.06, decay: 0.8, wave: "triangle" },
      ];

      const fundamental = 160;

      overtones.forEach((tone) => {
        const osc = ctx.createOscillator();
        const amp = ctx.createGain();

        osc.type = tone.wave as OscillatorType;
        osc.frequency.setValueAtTime(fundamental * tone.ratio, now);

        amp.gain.setValueAtTime(0, now);
        amp.gain.linearRampToValueAtTime(tone.gain, now + 0.005);
        amp.gain.exponentialRampToValueAtTime(0.0001, now + tone.decay);

        osc.connect(amp);
        amp.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + tone.decay + 0.1);
      });
    } catch (err) {
      console.warn("AudioContext failed:", err);
    }
  };

  const ringBell = (e: React.MouseEvent<HTMLDivElement>) => {
    playSynthesizedBell();
    
    setBellRung(true);
    setTimeout(() => setBellRung(false), 500);

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = {
      id: Date.now() + Math.random(),
      x,
      y,
    };
    
    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 2000);
  };

  return (
    <section id="rituals" className="section-spacing bg-[#161616]">
      <div className="container max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Sacred Ritual Details */}
          <div className="flex flex-col justify-center max-w-xl">
            <span className="text-[#cda250] font-['Inter'] text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
              Brahmin Heritage
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-white font-normal mb-8">
              परंपरा और संस्कार
            </h2>

            <div className="font-['Inter'] text-[#a0a0a0] text-sm sm:text-base leading-relaxed space-y-6">
              <p>
                At Pandttan Di Hatti, sweet-making is a sacred ritual. Every day begins with spiritual purification, prayers, and drawing a sacred vermillion <strong>Tilak</strong>.
              </p>
              <p>
                We adhere strictly to historical Brahmin customs. Sweets are prepared in a highly clean, silent kitchen filled with sweet <strong>incense smoke</strong>. Cardamom is ground fresh by hand, and cow ghee is melted in heavy traditional <strong>copper utensils</strong>.
              </p>
              <p className="border-l border-[#cda250]/30 pl-4 text-xs italic text-[#a0a0a0]/80">
                "Our kitchen remains a clean space, treated with the same respect as a family temple."
              </p>
            </div>
          </div>

          {/* Right Column: Straight and Aligned Sacred Bell Display */}
          <div className="flex justify-center">
            <div className="w-full max-w-[420px] aspect-square rounded-2xl border border-[#cda250]/20 bg-[#0f0f0f] p-8 flex flex-col items-center justify-center relative shadow-2xl overflow-hidden">
              
              {/* Pooja Background Art Overlay (Static & Straight) */}
              <div className="absolute inset-0 opacity-15 pointer-events-none rounded-2xl">
                <img 
                  src="/assets/sacred_pooja.webp" 
                  alt="Pooja ritual utensils details" 
                  className="w-full h-full object-cover scale-100" 
                  style={{ transform: "none" }}
                />
              </div>

              {/* Centered Straight Bell Button */}
              <div 
                onClick={ringBell}
                className="relative z-10 w-48 h-48 flex flex-col items-center justify-center border border-[#cda250]/20 rounded-full bg-[#161616]/95 hover:bg-black hover:border-[#cda250] transition-all duration-300 shadow-2xl cursor-pointer select-none"
              >
                {/* Expanding Concentric Chime Rings */}
                <div className="absolute inset-0 rounded-full pointer-events-none">
                  {ripples.map((ripple) => (
                    <span
                      key={ripple.id}
                      className="absolute rounded-full border border-[#cda250]/60 pointer-events-none"
                      style={{
                        top: ripple.y,
                        left: ripple.x,
                        width: "10px",
                        height: "10px",
                        transform: "translate(-50%, -50%)",
                        animation: "bellRipple 1.8s forwards cubic-bezier(0.1, 0.8, 0.3, 1)",
                      }}
                    />
                  ))}
                </div>

                {/* Bell Chime Icon - Straight, no swing rotation */}
                <motion.div
                  animate={bellRung ? { scale: [1, 1.08, 1] } : {}}
                  transition={{ duration: 0.3 }}
                  className="mb-4 text-[#cda250]"
                >
                  <svg 
                    width="60" 
                    height="60" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    style={{ transform: "none" }}
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    <circle cx="12" cy="3" r="1" />
                  </svg>
                </motion.div>

                <span className="font-['Playfair_Display'] text-[10px] tracking-[0.25em] text-[#cda250] uppercase font-bold">
                  TAP TO RING
                </span>
                <span className="text-[8px] font-sans text-gray-500 tracking-wider">
                  TEMPLE BELL
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
