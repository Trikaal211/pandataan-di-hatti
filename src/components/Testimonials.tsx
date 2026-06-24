import React from "react";
import { motion } from "framer-motion";

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      text: "For three generations, our family's Diwali, weddings, and celebrations have only featured sweets from Pandttan Di Hatti. The taste takes me back to my childhood. The aroma of pure ghee is unmistakable.",
      author: "Ramesh Kumar Thakur",
      location: "Hamirpur Bazaar",
      generations: "3 Generations of Trust",
    },
    {
      text: "Whenever my relatives visit from Chandigarh or Delhi, their only request is: 'Pandttan de laddu aur barfi pack karwa ke rakhna'. The melt-in-mouth barfi is simply divine. It is the pride of Himachal.",
      author: "Shreya Sharma",
      location: "Sughar, Kangra",
      generations: "Heritage Sweet Fan",
    },
    {
      text: "Their raw ground Besan is of such high quality that my grandmother refuses to make kadhi or pakoras with any other brand. The purity is visible in the texture and color. Truly unmatched Brahmin traditions.",
      author: "Dr. Vikram K. Sharma",
      location: "Hamirpur Main Town",
      generations: "Daily Patron since 1995",
    },
  ];

  return (
    <section className="section-spacing bg-[#0f0f0f]">
      <div className="container max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-left max-w-2xl mb-16">
          <span className="text-[#cda250] font-['Inter'] text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
            Endorsements
          </span>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-white font-normal mb-6">
            Words of Love
          </h2>
          <p className="text-[#a0a0a0] font-['Inter'] text-sm sm:text-base leading-relaxed">
            Hear from the families of Hamirpur who have shared their life's sweetest milestones with us.
          </p>
        </div>

        {/* Clean Spacious Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.author}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="luxury-testimonial-card flex flex-col justify-between"
            >
              {/* Review Text */}
              <p className="font-['Inter'] text-sm text-[#a0a0a0] leading-relaxed italic mb-8">
                "{review.text}"
              </p>

              {/* Reviewer Details */}
              <div className="border-t border-[#cda250]/15 pt-4 mt-auto">
                <span className="font-[#Inter] text-[9px] text-[#cda250] uppercase font-bold tracking-widest block mb-1">
                  {review.generations}
                </span>
                <h4 className="font-['Playfair_Display'] text-base text-white font-semibold">
                  {review.author}
                </h4>
                <span className="text-xs text-gray-500 font-serif">
                  {review.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
