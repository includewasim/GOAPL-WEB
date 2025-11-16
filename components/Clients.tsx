'use client';

import { motion } from 'framer-motion';

// Premium client logos with professional SVG designs
const clients = [
  {
    name: 'OpenAI',
    logo: (
      <svg className="h-8 w-auto" viewBox="0 0 120 32" fill="none">
        <path
          d="M60 32C66.6274 32 72 26.6274 72 20C72 13.3726 66.6274 8 60 8C53.3726 8 48 13.3726 48 20C48 26.6274 53.3726 32 60 32Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <text x="78" y="22" fill="currentColor" fontSize="16" fontWeight="600" fontFamily="system-ui">
          OpenAI
        </text>
      </svg>
    ),
  },
  {
    name: 'Cash App',
    logo: (
      <svg className="h-8 w-auto" viewBox="0 0 140 32" fill="currentColor">
        <rect x="0" y="6" width="20" height="20" rx="6" opacity="0.9" />
        <text x="28" y="22" fontSize="16" fontWeight="600" fontFamily="system-ui">
          Cash App
        </text>
      </svg>
    ),
  },
  {
    name: 'Scale',
    logo: (
      <svg className="h-8 w-auto" viewBox="0 0 100 32" fill="currentColor">
        <text x="0" y="22" fontSize="18" fontWeight="400" fontFamily="system-ui" letterSpacing="3">
          scale
        </text>
      </svg>
    ),
  },
  {
    name: 'Ramp',
    logo: (
      <svg className="h-8 w-auto" viewBox="0 0 110 32" fill="currentColor">
        <text x="0" y="22" fontSize="18" fontWeight="600" fontFamily="system-ui">
          ramp
        </text>
        <path d="M 92 12 L 102 20 L 92 20 Z" opacity="0.9" />
      </svg>
    ),
  },
  {
    name: 'Vercel',
    logo: (
      <svg className="h-8 w-auto" viewBox="0 0 130 32" fill="currentColor">
        <path d="M 12 8 L 22 24 L 2 24 Z" opacity="0.9" />
        <text x="30" y="22" fontSize="16" fontWeight="600" fontFamily="system-ui">
          Vercel
        </text>
      </svg>
    ),
  },
  {
    name: 'Coinbase',
    logo: (
      <svg className="h-8 w-auto" viewBox="0 0 150 32" fill="currentColor">
        <text x="0" y="22" fontSize="16" fontWeight="400" fontFamily="system-ui">
          coinbase
        </text>
      </svg>
    ),
  },
  {
    name: 'Boom',
    logo: (
      <svg className="h-8 w-auto" viewBox="0 0 110 32" fill="currentColor">
        <circle cx="12" cy="16" r="3" />
        <circle cx="20" cy="16" r="3" />
        <circle cx="28" cy="16" r="3" />
        <text x="38" y="22" fontSize="16" fontWeight="600" fontFamily="system-ui">
          BOOM
        </text>
      </svg>
    ),
  },
  {
    name: 'Cursor',
    logo: (
      <svg className="h-8 w-auto" viewBox="0 0 150 32" fill="currentColor">
        <rect x="0" y="10" width="14" height="14" rx="3" opacity="0.9" />
        <text x="22" y="22" fontSize="16" fontWeight="600" fontFamily="system-ui" letterSpacing="1">
          CURSOR
        </text>
      </svg>
    ),
  },
];

export default function Clients() {
  return (
    <section id="customers" className="relative bg-black py-28 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-semibold text-white mb-4 leading-tight tracking-tight">
            Powering the world's best product teams.
          </h2>
          <p className="text-[#9ca3af] text-lg lg:text-xl">
            From next-gen startups to established enterprises.
          </p>
        </motion.div>

        {/* Infinite Marquee Container */}
        <div className="relative py-8">
          {/* Marquee Track */}
          <div className="flex overflow-hidden">
            <div className="flex animate-marquee">
              {/* First set of logos */}
              {clients.map((client, index) => (
                <div
                  key={`first-${index}`}
                  className="flex items-center justify-center mx-12 lg:mx-20 flex-shrink-0"
                >
                  <div className="text-white opacity-70 hover:opacity-100 transition-opacity duration-500 cursor-pointer">
                    {client.logo}
                  </div>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {clients.map((client, index) => (
                <div
                  key={`second-${index}`}
                  className="flex items-center justify-center mx-12 lg:mx-20 flex-shrink-0"
                >
                  <div className="text-white opacity-70 hover:opacity-100 transition-opacity duration-500 cursor-pointer">
                    {client.logo}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Left Fade Mask */}
          <div className="absolute left-0 top-0 bottom-0 w-24 lg:w-32 bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none z-10" />

          {/* Right Fade Mask */}
          <div className="absolute right-0 top-0 bottom-0 w-24 lg:w-32 bg-gradient-to-l from-black via-black/80 to-transparent pointer-events-none z-10" />
        </div>

        {/* Optional Stats or Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mt-20"
        >
          <p className="text-[#666666] text-sm">
            Trusted by innovative companies worldwide
          </p>
        </motion.div>
      </div>

    </section>
  );
}