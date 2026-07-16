"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

const FEATURES = [
  {
    id: 1,
    image: "/landing-page/C1.png",
    title: "Real-Time Market Sentiment",
    description:
      "Understand overall market momentum with AI-powered sentiment analysis and trend detection.",
  },
  {
    id: 2,
    image: "/landing-page/C2.png",
    title: "AI Confidence Score",
    description:
      "AI analysis evaluates market conditions, trend strength, and price movement to generate high-confidence trading insights.",
  },
  {
    id: 3,
    image: "/landing-page/C3.png",
    title: "Smart Support & Resistance",
    description:
      "Automatically identify key price zones and potential breakout areas using intelligent analysis.",
  },
  {
    id: 4,
    image: "/landing-page/C4.png",
    title: "Real-Time Alerts",
    description:
      "Instant notifications when your target stocks hit critical price levels or generate new trade signals.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function FeaturesSection() {
  return (
    <section
      id="feature"
      className="w-full bg-background md:py-24 relative overflow-hidden md:px-4 lg:px-0"
    >
      <div className="customContainer mx-auto px-4 md:px-0 relative z-10 flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
          >
            <span className="golden-gradient-text">Everything</span> You Need to
            Win
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-gray-400 text-base md:text-lg font-medium max-w-2xl mx-auto"
          >
            Professional tools, simplified for serious retail traders.
          </motion.p>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-225 w-full"
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              className="flex flex-col bg-background rounded-2xl border border-[#FFD451]/20 overflow-hidden hover:border-[#FFD451]/60 transition-all duration-500 group shadow-[0_0_15px_rgba(255,212,81,0.02)] hover:shadow-[0_0_30px_rgba(255,212,81,0.1)] hover:-translate-y-1"
            >
              <div className="w-full relative overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="px-6 pb-6 relative z-10 -mt-20 sm:-mt-24">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-[#A1A1AA] leading-relaxed text-[13px] md:text-sm pr-2">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
