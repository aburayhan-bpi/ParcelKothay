"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const REVIEWS = [
  {
    text: "The insights provided by AI are invaluable, helping me make more informed decisions in real-time.",
    author: "David Kim",
    title: "Options Trader",
  },
  {
    text: "AI tools have transformed my workflow, allowing for greater efficiency and accuracy in my analyses.",
    author: "Sarah Chen",
    title: "Data Analyst",
  },
  {
    text: "With AI's predictive models, I can anticipate market trends and adjust strategies accordingly.",
    author: "John Doe",
    title: "Financial Consultant",
  },
  {
    text: "This platform gives me the institutional-grade tools I need to compete with the big players.",
    author: "Michael Ross",
    title: "Day Trader",
  },
  {
    text: "The support and resistance mapping is incredibly accurate. It's my daily driver for setups.",
    author: "Elena Rostova",
    title: "Swing Trader",
  },
];

export default function ReviewSection() {
  // Duplicate array multiple times for a seamless infinite marquee
  const duplicatedReviews = [...REVIEWS, ...REVIEWS, ...REVIEWS, ...REVIEWS];

  return (
    <section
      id="review"
      className="w-full bg-background pt-20 md:pt-0 md:py-24 relative overflow-hidden "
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
            Trusted By <span className="golden-gradient-text">Traders</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-gray-400 text-base md:text-lg font-medium max-w-2xl mx-auto"
          >
            Helping traders make smarter decisions with intelligent market
            insights.
          </motion.p>
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="relative w-full">
        {/* Edge Gradients for smooth fade in/out */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-6 w-max pl-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 40,
            repeat: Infinity,
          }}
        >
          {duplicatedReviews.map((review, index) => (
            <div
              key={index}
              className="flex flex-col bg-background border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-colors w-[320px] md:w-100 shrink-0"
            >
              <div className="flex gap-1.5 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand text-brand" />
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed text-[15px] mb-8 grow">
                {review.text}
              </p>
              <div>
                <h4 className="text-white font-bold text-base md:text-lg">
                  {review.author}
                </h4>
                <p className="text-gray-500 text-sm mt-0.5">{review.title}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
