'use client';

import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  const [displayedText, setDisplayedText] = useState('');
  const controls = useAnimation();
  
  const fullText = "Galaxy is a purpose-built tool for modern office automation";
  
  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 30); // Speed of typing animation
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen bg-black overflow-hidden">
      {/* Navbar */}
      <nav className="relative z-50 px-6 lg:px-12 py-5">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Image
              src="/galaxylogo.webp"
              alt="Galaxy Office Automation"
              width={140}
              height={35}
              priority
              className="h-8 w-auto"
            />
          </motion.div>

          {/* Center Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden lg:flex items-center gap-8"
          >
            <a href="#offerings" className="text-[#9ca3af] hover:text-white transition-colors text-[15px]">
              Product
            </a>
            <a href="#about" className="text-[#9ca3af] hover:text-white transition-colors text-[15px]">
              Resources
            </a>
            <a href="#customers" className="text-[#9ca3af] hover:text-white transition-colors text-[15px]">
              Pricing
            </a>
            <a href="#customers" className="text-[#9ca3af] hover:text-white transition-colors text-[15px]">
              Customers
            </a>
            <a href="#testimonials" className="text-[#9ca3af] hover:text-white transition-colors text-[15px]">
              Now
            </a>
            <a href="#contact" className="text-[#9ca3af] hover:text-white transition-colors text-[15px]">
              Contact
            </a>
          </motion.div>

          {/* Right Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex items-center gap-4"
          >
            <button className="text-white hover:text-[#9ca3af] transition-colors text-[15px] px-4 py-2">
              Log in
            </button>
            <button className="bg-white text-black hover:bg-[#e5e5e5] transition-all px-5 py-2.5 rounded-lg text-[15px] font-medium">
              Sign up
            </button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 px-6 lg:px-12 pt-20 lg:pt-32 pb-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-[600px] lg:max-w-[700px]">
            {/* Main Headline with Typing Animation */}
            <div className="mb-8">
              <h1 className="text-[32px] sm:text-[42px] lg:text-[52px] xl:text-[56px] leading-[1.2] font-semibold text-white tracking-tight">
                {displayedText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
                  className="inline-block w-1 h-[0.9em] bg-white ml-1 align-middle"
                />
              </h1>
            </div>

            {/* Subtext with Staggered Word Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="space-y-3 mb-12"
            >
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.6 }}
                className="text-[#9ca3af] text-[16px] lg:text-[18px] leading-relaxed"
              >
                {/* Word-by-word animation */}
                {['Meet', 'the', 'system', 'for', 'intelligent', 'workspace', 'management.'].map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 1.6 + index * 0.05 }}
                    className="inline-block mr-[0.3em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 2.0 }}
                className="text-[#9ca3af] text-[16px] lg:text-[18px] leading-relaxed"
              >
                {['Streamline', 'operations,', 'workflows,', 'and', 'office', 'efficiency.'].map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 2.0 + index * 0.05 }}
                    className="inline-block mr-[0.3em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.4 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center bg-white text-black hover:bg-[#e5e5e5] transition-all px-7 py-3.5 rounded-lg text-[16px] font-medium"
              >
                Start building
              </motion.a>
              <a
                href="#offerings"
                className="inline-flex items-center gap-2 text-[#9ca3af] hover:text-white transition-colors text-[16px] group"
              >
                <span>New: Galaxy automation suite</span>
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Product Mockup - Angled UI */}
      <motion.div
        initial={{ opacity: 0, x: 100, y: 50 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1, delay: 0.8, ease: [0.4, 0.0, 0.2, 1] }}
        className="absolute right-0 top-1/2 -translate-y-1/4 w-[50%] xl:w-[48%] hidden lg:block pointer-events-none"
        style={{
          transform: 'translateY(-20%) rotate(-2deg)',
        }}
      >
        <div className="relative">
          {/* Main Dashboard Mockup */}
          <div className="bg-gradient-to-br from-[#111111] to-[#0a0a0a] rounded-xl border border-[#222222] shadow-2xl overflow-hidden">
            {/* Mockup Header */}
            <div className="bg-[#0a0a0a] border-b border-[#222222] px-6 py-4 flex items-center gap-3">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#333333]"></div>
                <div className="w-3 h-3 rounded-full bg-[#333333]"></div>
                <div className="w-3 h-3 rounded-full bg-[#333333]"></div>
              </div>
              <div className="flex-1 flex items-center gap-2 ml-4">
                <div className="w-4 h-4 text-[#666666]">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z" />
                  </svg>
                </div>
                <div className="text-[#666666] text-sm">Galaxy Dashboard</div>
              </div>
            </div>

            {/* Mockup Sidebar */}
            <div className="flex">
              <div className="w-60 bg-[#0a0a0a] border-r border-[#222222] p-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#151515] text-white text-sm">
                    <div className="w-5 h-5 rounded bg-gradient-to-br from-[#11468f] to-[#da1212]"></div>
                    <span>Automation</span>
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#666666] text-sm hover:bg-[#151515] transition-colors">
                    <div className="w-5 h-5 rounded bg-[#222222]"></div>
                    <span>Workflows</span>
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#666666] text-sm hover:bg-[#151515] transition-colors">
                    <div className="w-5 h-5 rounded bg-[#222222]"></div>
                    <span>Analytics</span>
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#666666] text-sm hover:bg-[#151515] transition-colors">
                    <div className="w-5 h-5 rounded bg-[#222222]"></div>
                    <span>Reports</span>
                  </div>
                </div>
              </div>

              {/* Mockup Content */}
              <div className="flex-1 p-6">
                <div className="space-y-4">
                  {/* Task Card 1 */}
                  <div className="bg-[#151515] rounded-lg p-4 border border-[#222222]">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#11468f]"></div>
                        <span className="text-white text-sm font-medium">Office Systems Integration</span>
                      </div>
                      <span className="text-[#666666] text-xs">2h</span>
                    </div>
                    <p className="text-[#666666] text-xs ml-5">
                      Automated workflow deployment successful
                    </p>
                  </div>

                  {/* Task Card 2 */}
                  <div className="bg-[#151515] rounded-lg p-4 border border-[#222222]">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#da1212]"></div>
                        <span className="text-white text-sm font-medium">Equipment Monitoring</span>
                      </div>
                      <span className="text-[#666666] text-xs">5h</span>
                    </div>
                    <p className="text-[#666666] text-xs ml-5">
                      Real-time status updates configured
                    </p>
                  </div>

                  {/* Task Card 3 */}
                  <div className="bg-[#151515] rounded-lg p-4 border border-[#222222]">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#666666]"></div>
                        <span className="text-white text-sm font-medium">Efficiency Analytics</span>
                      </div>
                      <span className="text-[#666666] text-xs">1d</span>
                    </div>
                    <p className="text-[#666666] text-xs ml-5">
                      Monthly performance metrics generated
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Card - Top Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="absolute -top-8 -right-12 bg-[#0a0a0a] border border-[#222222] rounded-lg p-4 shadow-2xl"
            style={{ transform: 'rotate(3deg)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
              <span className="text-white text-xs font-medium">Delete notification</span>
            </div>
            <p className="text-[#666666] text-[10px]">System updated successfully</p>
          </motion.div>

          {/* Floating Card - Bottom Right */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="absolute bottom-16 -right-8 bg-[#0a0a0a] border border-[#222222] rounded-lg p-4 shadow-2xl max-w-[200px]"
            style={{ transform: 'rotate(-2deg)' }}
          >
            <div className="text-white text-sm font-medium mb-2">Automation Report</div>
            <div className="space-y-1">
              <div className="flex justify-between text-[10px]">
                <span className="text-[#666666]">Efficiency</span>
                <span className="text-white">98.5%</span>
              </div>
              <div className="w-full h-1 bg-[#222222] rounded-full overflow-hidden">
                <div className="h-full w-[98.5%] bg-gradient-to-r from-[#11468f] to-[#da1212]"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Gradient Overlay for Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 pointer-events-none"></div>
    </section>
  );
}