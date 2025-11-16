'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.4, 0.0, 0.2, 1] },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.4, 0.0, 0.2, 1] },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="relative min-h-screen bg-black py-32 px-6 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          {/* Left Content */}
          <div className="space-y-12">
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-[#11468f]/10 to-[#da1212]/10 border border-[#222222] text-[#9ca3af] text-sm font-medium">
                About Galaxy
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h2 className="text-5xl lg:text-6xl font-semibold text-white leading-tight tracking-tight">
                We believe in doing the right thing
              </h2>
              <p className="text-[#9ca3af] text-lg lg:text-xl leading-relaxed max-w-xl">
                Foster a supportive and inclusive environment where our team can thrive. We believe in doing the right thing, always.
              </p>
            </motion.div>

            {/* Feature Cards */}
            <motion.div variants={itemVariants} className="grid sm:grid-cols-2 gap-6">
              {/* Growth Card */}
              <motion.div
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="group relative bg-[#0f0f0f] border border-[#333333] rounded-xl p-6 hover:border-[#444444] transition-all duration-300 backdrop-blur-sm"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#11468f]/30 to-[#11468f]/10 border border-[#11468f]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-6 h-6 text-[#11468f]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>

                {/* Content */}
                <h3 className="text-white text-xl font-semibold mb-2">Growth</h3>
                <p className="text-[#b0b0b0] text-sm leading-relaxed">
                  Our mission is to drive growth & improve progress.
                </p>

                {/* Hover Gradient Line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#11468f] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-xl" />
              </motion.div>

              {/* Revenue Card */}
              <motion.div
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="group relative bg-[#0f0f0f] border border-[#333333] rounded-xl p-6 hover:border-[#444444] transition-all duration-300 backdrop-blur-sm"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#da1212]/30 to-[#da1212]/10 border border-[#da1212]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-6 h-6 text-[#da1212]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>

                {/* Content */}
                <h3 className="text-white text-xl font-semibold mb-2">Revenue</h3>
                <p className="text-[#b0b0b0] text-sm leading-relaxed">
                  Our mission is to drive growth & improve progress.
                </p>

                {/* Hover Gradient Line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#da1212] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-xl" />
              </motion.div>
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={itemVariants}>
              <motion.a
                href="#offerings"
                whileHover={{ x: 4 }}
                className="inline-flex items-center gap-2 text-white hover:text-[#9ca3af] transition-colors text-base group"
              >
                <span>Learn More</span>
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Visual - Abstract Geometric Shape */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={isInView ? { opacity: 1, scale: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: [0.4, 0.0, 0.2, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-[600px] mx-auto">
              {/* Main Gradient Orb - INCREASED OPACITY */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#11468f]/30 via-[#da1212]/20 to-transparent rounded-[40px] blur-3xl" />

              {/* Geometric Grid */}
              <div className="absolute inset-0 rounded-[40px] border border-[#333333] bg-gradient-to-br from-[#0a0a0a] to-black overflow-hidden">
                {/* Grid Pattern - INCREASED OPACITY FROM 20% TO 50% */}
                <div className="absolute inset-0 opacity-50">
                  <svg width="100%" height="100%">
                    <defs>
                      <pattern
                        id="grid"
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke="#555555"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {/* Animated Gradient Circles - INCREASED OPACITY */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.7, 0.5],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-br from-[#11468f]/40 to-transparent rounded-full blur-2xl"
                />

                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.4, 0.6, 0.4],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-gradient-to-br from-[#da1212]/30 to-transparent rounded-full blur-3xl"
                />

                {/* Floating Elements - INCREASED BORDER OPACITY */}
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-1/3 left-1/3 w-24 h-24 border-2 border-[#11468f]/50 rounded-xl rotate-12"
                />

                <motion.div
                  animate={{
                    y: [0, 20, 0],
                    rotate: [0, -5, 0],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-1/3 right-1/3 w-32 h-32 border-2 border-[#da1212]/50 rounded-2xl -rotate-12"
                />

                {/* Center Spotlight - INCREASED OPACITY */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-40 h-40 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-xl" />
                </div>
              </div>

              {/* Floating Stats Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -top-8 -left-8 bg-[#0a0a0a] border border-[#333333] rounded-xl p-4 shadow-2xl backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#11468f] to-[#11468f]/50 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">98.5%</div>
                    <div className="text-[#888888] text-xs">Efficiency</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="absolute -bottom-8 -right-8 bg-[#0a0a0a] border border-[#333333] rounded-xl p-4 shadow-2xl backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#da1212] to-[#da1212]/50 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">24/7</div>
                    <div className="text-[#888888] text-xs">Uptime</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Background Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-[#11468f]/5 to-transparent blur-3xl pointer-events-none" />
    </section>
  );
}