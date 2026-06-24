import React from "react";
import { ShieldCheck, Award, Leaf, Zap } from "lucide-react";
import { motion } from "framer-motion";

export const PurityPromise: React.FC = () => {
  const promises = [
    {
      icon: <ShieldCheck size={24} />,
      title: "100% Shudh Ingredients",
      description: "We slow-mill Chana Dal on traditional stone chakkis and source dry fruits directly from pristine Himachal valleys. Absolutely no fillers or artificial colors.",
    },
    {
      icon: <Award size={24} />,
      title: "Made with Desi Ghee",
      description: "We use only A2 cow Desi Ghee. No hydrogenated fats, vanaspati, or cheap vegetable oils are ever allowed in our kitchen.",
    },
    {
      icon: <Leaf size={24} />,
      title: "No Preservatives",
      description: "Prepared fresh daily in small batches. Zero shelf-life extenders, chemical stabilizers, or coloring agents are added.",
    },
    {
      icon: <Zap size={24} />,
      title: "Traditional Recipes",
      description: "We do not modernize our processes. The roasting times, cardamon proportions, and hand-rolling steps remain exactly as they were in 1947.",
    },
  ];

  return (
    <section id="purity" className="section-spacing bg-[#0f0f0f]">
      <div className="container max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-left max-w-2xl mb-16">
          <span className="text-[#cda250] font-['Inter'] text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
            Our Standard
          </span>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#faf9f6] font-normal mb-6">
            Purity Promise
          </h2>
          <p className="text-[#a0a0a0] font-['Inter'] text-sm sm:text-base leading-relaxed">
            Our values are deeply rooted in the soil of Himachal and the spiritual traditions of our ancestors.
          </p>
        </div>

        {/* 4-Column Grid Layout (Rolex/Apple Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {promises.map((promise, index) => (
            <motion.div
              key={promise.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 border border-[#cda250]/15 rounded bg-[#161616] flex flex-col justify-between hover:border-[#cda250]/40 transition-colors duration-300"
            >
              <div>
                {/* Gold icon container */}
                <div className="w-12 h-12 rounded-sm border border-[#cda250]/30 flex items-center justify-center text-[#cda250] mb-6 bg-black">
                  {promise.icon}
                </div>
                <h3 className="font-['Playfair_Display'] text-lg text-white mb-4">
                  {promise.title}
                </h3>
                <p className="text-[#a0a0a0] text-xs sm:text-sm font-['Inter'] leading-relaxed">
                  {promise.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
