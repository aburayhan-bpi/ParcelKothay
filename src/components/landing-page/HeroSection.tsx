"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen pt-32 pb-34 md:pb-16 flex flex-col items-center justify-center overflow-hidden bg-[#0A0A0A]">
      {/* Background Layers */}
      {/* Original Image-based Wavy Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-80"
        style={{
          backgroundImage: "url('/landing-page/wavy_line_pattern.png')",
          backgroundSize: "100vw auto",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Content */}
      <div className="customContainer mx-auto relative z-10 px-4 md:px-0 flex flex-col items-center text-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-5xl lg:text-[64px] font-extrabold text-foreground leading-[1.15] tracking-tight max-w-full md:max-w-4xl"
        >
          Trade With <span className="golden-gradient-text">Precision</span>
          <br />
          Intelligence
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="mt-6 text-base md:text-lg text-muted-foreground md:max-w-2xl mx-auto leading-relaxed"
        >
          Will Knowledge delivers institutional-grade AI analysis for US
          equities — real-time signals, support/resistance mapping, and price
          targets with confidence scoring.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mt-10"
        >
          <Link
            href="/register"
            className="group flex items-center gap-2 px-10 py-4 text-lg font-bold text-brand-dark golden-gradient-card border-none! hover:brightness-105 transition-all active:scale-95 shadow-[0_4px_20px_rgba(255,212,81,0.2)]"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </motion.div>

        {/* Dashboard Mockup Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-12 w-full max-w-4xl relative md:px-6 lg:px-0"
        >
          {/* Subtle Golden Glow Behind Monitor */}
          <div className="absolute inset-0 bg-brand opacity-5 blur-[100px] rounded-full scale-75" />

          <Image
            src="/landing-page/pc.png"
            alt="Platform Dashboard Preview"
            width={1200}
            height={800}
            className="w-full h-auto object-contain relative z-10"
            priority
            draggable={false}
          />
        </motion.div>
      </div>
    </section>
  );
}
