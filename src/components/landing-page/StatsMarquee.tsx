"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "15K+", label: "Active Traders" },
  { value: "500K+", label: "Signals Delivered" },
  { value: "125K+", label: "Levels Generated" },
  { value: "92%", label: "Accuracy Percentage" },
];

export default function StatsMarquee() {
  // Duplicate array multiple times to ensure the marquee never runs out of content on large screens
  const duplicatedStats = [...STATS, ...STATS, ...STATS, ...STATS];

  return (
    <section className="w-full bg-background -mt-14 md:mt-0 mb-20 md:mb-0 overflow-hidden relative">
      {/* Edge Gradients for smooth fade in/out */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-6 w-max pl-6"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          ease: "linear",
          duration: 30, // Slow, elegant speed
          repeat: Infinity,
        }}
      >
        {duplicatedStats.map((stat, index) => (
          <div
            key={index}
            className="flex flex-col justify-center min-w-60 h-25 bg-[#111111] border border-white/5 rounded-2xl px-6 hover:border-white/10 transition-colors shrink-0"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-1.5 tracking-tight">
              {stat.value}
            </h3>
            <p className="text-gray-400 text-xs md:text-sm font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
