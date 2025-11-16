'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface TestimonialCardProps {
  title: string;
  description: string;
  name: string;
  company: string;
  avatar: string;
  index: number;
}

/**
 * Galaxy-Branded Testimonial Card
 * Uses Galaxy Office Automation brand colors (#11468f and #da1212)
 */

export default function TestimonialCardGalaxy({
  title,
  description,
  name,
  company,
  avatar,
  index,
}: TestimonialCardProps) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.4, 0.0, 0.2, 1],
      },
    },
  };

  // Alternate between blue and red gradients for variety
  const gradientClass = index % 2 === 0 
    ? 'from-[#11468f] to-[#11468f]/70' 
    : 'from-[#da1212] to-[#da1212]/70';
  
  const glowColor = index % 2 === 0
    ? 'rgba(17, 70, 143, 0.2)' // Galaxy Blue
    : 'rgba(218, 18, 18, 0.2)'; // Galaxy Red

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{
        borderColor: 'rgba(255, 255, 255, 0.1)',
        boxShadow: `0 0 20px ${glowColor}`,
      }}
      className="relative bg-[#12121A] border border-white/5 rounded-2xl p-8 transition-all duration-300 hover:border-white/10 group"
    >
      {/* Quote Icon with Galaxy Gradient */}
      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <svg
          className="w-5 h-5 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>

      {/* Title */}
      <h3 className="text-white text-xl font-semibold mb-3 leading-tight">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed mb-6">
        {description}
      </p>

      {/* Author Info */}
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <div>
          <p className="text-white font-medium text-sm">{name}</p>
          <p className="text-gray-500 text-xs mt-0.5">{company}</p>
        </div>

        {/* Avatar/Flag */}
        <div className={`relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-white/10 group-hover:ring-${index % 2 === 0 ? '[#11468f]' : '[#da1212]'}/50 transition-all duration-300`}>
          <Image
            src={avatar}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Subtle Galaxy Glow Effect on Hover */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradientClass} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
    </motion.div>
  );
}