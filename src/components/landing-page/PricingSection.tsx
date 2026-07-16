"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { HiCheckBadge } from "react-icons/hi2";

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="w-full bg-background py-24 relative overflow-hidden md:px-4 lg:px-0"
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
            Choose Your <span className="golden-gradient-text">Plan</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-gray-400 text-base md:text-lg font-medium max-w-2xl mx-auto"
          >
            Upgrade to unlock full AI analysis
          </motion.p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="flex flex-col md:flex-row gap-6 lg:gap-8 w-full max-w-4xl justify-center items-stretch">
          {/* Free Plan Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex-1 w-full max-w-105 mx-auto bg-[#131313] rounded-20 border border-white/5 p-8 md:p-10 flex flex-col shadow-lg"
          >
            <h2 className="text-xl font-bold text-white mb-4">Free</h2>
            <div className="flex items-end gap-1 mb-6">
              <span className="text-5xl font-bold text-white leading-none tracking-tight">
                0$
              </span>
              <span className="text-gray-400 text-sm mb-1">/month</span>
            </div>

            <div className="w-full h-px bg-white/10 mb-8" />

            <div className="flex-1 flex flex-col gap-4 mb-10">
              {[
                "5 stocks on watchlist",
                "Basic AI signals (delayed)",
                "End-of-day price alerts (3 max)",
                "Daily market summary",
                "Community forum access",
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <HiCheckBadge className="w-5 h-5 text-white shrink-0" />
                  <span className="text-sm text-gray-300 leading-tight">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <button className="w-full py-4 bg-muted-foreground/60 border-none! text-foreground rounded-20 font-bold hover:brightness-105 transition-all duration-200 mt-auto active:scale-95 cursor-pointer">
              Continue with Free
            </button>
          </motion.div>

          {/* Premium Plan Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex-1 w-full max-w-105 mx-auto relative isolate rounded-20 shadow-2xl overflow-hidden bg-[#FFD451]/5"
          >
            {/* Background Grid Image */}
            <div className="absolute inset-0 bg-[url('/subscription_card_bg_grid.png')] bg-cover bg-center -z-20 opacity-50 mix-blend-screen" />

            {/* Top Right Brand Glow */}
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(circle at top right, rgba(255, 212, 81, 0.25) 0%, transparent 60%)",
              }}
            />

            {/* Border / Ring */}
            <div className="absolute inset-0 rounded-20 ring-1 ring-inset ring-[#FFD451]/30 pointer-events-none" />

            <div className="p-8 md:p-10 flex flex-col h-full w-full relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-[#FFD451] fill-[#FFD451]" />
                <h2 className="text-xl font-bold golden-gradient-text">
                  Premium
                </h2>
              </div>
              <div className="flex items-end gap-1 mb-6">
                <span className="text-5xl font-bold text-white leading-none tracking-tight">
                  120$
                </span>
                <span className="text-gray-400 text-sm mb-1">/month</span>
              </div>

              <div className="w-full h-px bg-[#FFD451]/20 mb-8" />

              <div className="flex-1 flex flex-col gap-4 mb-10">
                {[
                  "Unlimited watchlist",
                  "Real-time AI buy/sell signals",
                  "Unlimited instant alerts",
                  "Multi-timeframe S/R analysis",
                  "AI price target projections",
                  "Volume confirmation signals",
                  "Momentum & trend scoring",
                  "Premium Discord community",
                  "Priority email support",
                  "API access (coming soon)",
                ].map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <HiCheckBadge className="w-5 h-5 text-brand shrink-0" />
                    <span className="text-sm text-gray-200 leading-tight">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <button className="w-full py-4 golden-gradient-card border-none! text-brand-dark font-bold hover:brightness-105 transition-all duration-200 shadow-[0_4px_20px_rgba(255,212,81,0.2)] mt-auto active:scale-95 cursor-pointer">
                Upgrade to Premium
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
