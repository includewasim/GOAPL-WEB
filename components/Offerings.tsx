'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { JSX, useRef } from 'react';

interface Offering {
  title: string;
  description: string;
  features: string[];
  icon: JSX.Element;
  direction: 'left' | 'right';
}

const offerings: Offering[] = [
  {
    title: 'Self-driving Office Operations',
    description: 'Streamline your office management workflows with AI assistance for routine, manual tasks.',
    features: [
      'Automated workflow deployment',
      'Real-time equipment monitoring',
      'Intelligent task scheduling',
      'Performance analytics dashboard',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
    direction: 'left',
  },
  {
    title: 'Galaxy Integration Suite',
    description: 'Connect Galaxy to your favorite tools including Slack, Teams, Gmail, and more.',
    features: [
      'Seamless third-party integrations',
      'API-first architecture',
      'Real-time data synchronization',
      'Custom workflow builders',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
        />
      </svg>
    ),
    direction: 'right',
  },
  {
    title: 'Advanced Analytics Engine',
    description: 'Gain deep insights into office performance with AI-powered analytics and predictive modeling.',
    features: [
      'Real-time performance metrics',
      'Predictive maintenance alerts',
      'Custom report generation',
      'Data visualization dashboards',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    direction: 'left',
  },
  {
    title: 'Smart Automation Platform',
    description: 'Automate repetitive tasks and workflows with intelligent automation that learns and adapts.',
    features: [
      'No-code automation builder',
      'AI-powered decision making',
      'Conditional workflow logic',
      'Multi-step automation chains',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    direction: 'right',
  },
];

export default function Offerings() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-150px' });

  const createCardVariants = (direction: 'left' | 'right'): Variants => ({
    hidden: {
      opacity: 0,
      x: direction === 'left' ? -80 : 80,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <section
      id="offerings"
      ref={ref}
      className="relative min-h-screen bg-black py-32 px-6 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-16"
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-[#11468f]/10 to-[#da1212]/10 border border-[#222222] text-[#9ca3af] text-sm font-medium mb-8">
            Our Offerings
          </div>
          <h2 className="text-5xl lg:text-6xl font-semibold text-white leading-tight tracking-tight mb-6">
            Unleash Your Potential
          </h2>
          <p className="text-[#9ca3af] text-lg lg:text-xl leading-relaxed max-w-3xl">
            Our suite of intelligent automation tools is designed to transform how your office operates, delivering efficiency and insights at scale.
          </p>
        </motion.div>

        {/* Offerings Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-6"
        >
          {offerings.map((offering, index) => (
            <motion.div
              key={index}
              variants={createCardVariants(offering.direction)}
              className="group relative"
            >
              {/* Card Container */}
              <div className="relative bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-10 hover:border-[#2a2a2a] transition-all duration-500 overflow-hidden">
                {/* Blurred Glow Background */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#11468f]/10 to-[#da1212]/10 rounded-full blur-3xl" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#11468f]/20 to-[#11468f]/5 border border-[#11468f]/20 flex items-center justify-center mb-6 text-[#11468f] group-hover:scale-110 transition-transform duration-500">
                    {offering.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl lg:text-3xl font-semibold text-white mb-4 leading-tight">
                    {offering.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#9ca3af] text-base lg:text-lg leading-relaxed mb-8">
                    {offering.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3">
                    {offering.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{
                          duration: 0.4,
                          delay: 0.8 + index * 0.2 + featureIndex * 0.1,
                          ease: [0.25, 0.1, 0.25, 1],
                        }}
                        className="flex items-start gap-3 text-[#666666] text-sm group-hover:text-[#9ca3af] transition-colors duration-300"
                      >
                        <svg
                          className="w-5 h-5 text-[#11468f] flex-shrink-0 mt-0.5"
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
                        <span>{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Learn More Link */}
                  <motion.a
                    href="#contact"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: 1.2 + index * 0.2 }}
                    className="inline-flex items-center gap-2 mt-8 text-white hover:text-[#9ca3af] transition-colors group/link"
                  >
                    <span className="text-sm font-medium">Learn more</span>
                    <svg
                      className="w-4 h-4 transition-transform group-hover/link:translate-x-1"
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
                </div>

                {/* Inner Blur Overlay Effect */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#11468f]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-16 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-white text-black hover:bg-[#e5e5e5] transition-all px-8 py-4 rounded-lg text-base font-medium shadow-lg hover:shadow-xl"
          >
            Get Started
          </a>
        </motion.div>
      </div>

      {/* Background Gradient Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-b from-[#11468f]/5 to-transparent blur-3xl pointer-events-none" />
    </section>
  );
}