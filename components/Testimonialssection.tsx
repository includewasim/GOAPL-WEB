'use client';

import { motion } from 'framer-motion';
import TestimonialCardGalaxy from './TestimonialCard';

const testimonials = [
  {
    title: 'Empowering Non-Technical Users to Design Like Real Pros',
    description:
      'With Galaxy, I can bring my ideas to life quickly and effortlessly. It has streamlined my workflow and elevated my workspace automation to a whole new level.',
    name: 'Emily Rodriguez',
    company: 'ELEVATION DESIGN CO.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
  },
  {
    title: 'Unleash Your Creativity and Deliver Exceptional Solutions',
    description:
      'Galaxy made workspace automation accessible to me as a non-technical person. It\'s intuitive, powerful, and offers a wide range of customization options.',
    name: 'David Lee',
    company: 'VISION STUDIO',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  },
  {
    title: 'Effortless Automation for a Time-Saving Experience',
    description:
      'Galaxy provides endless automation possibilities without the need for coding. It\'s a game-changer for businesses who want to focus on productivity.',
    name: 'Michael Anderson',
    company: 'SWIFT SOLUTIONS',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  },
  {
    title: 'Transform Your Office Operations with Smart Automation',
    description:
      'The platform has revolutionized how we handle daily tasks. Galaxy\'s automation tools are incredibly user-friendly and have saved us countless hours.',
    name: 'Sarah Chen',
    company: 'TECH INNOVATORS',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    title: 'Seamless Integration Across All Our Systems',
    description:
      'Galaxy Office Automation integrates perfectly with our existing tools. The seamless workflow has dramatically improved our team\'s efficiency and collaboration.',
    name: 'James Martinez',
    company: 'GLOBAL ENTERPRISES',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
  },
  {
    title: 'Professional Results Without the Complexity',
    description:
      'As a small business owner, Galaxy has been invaluable. I can now automate complex processes without hiring additional tech staff or spending hours learning.',
    name: 'Lisa Thompson',
    company: 'CREATIVE VENTURES',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
  },
];

export default function TestimonialsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0.0, 0.2, 1],
      },
    },
  };

  return (
    <section
      id="testimonials"
      className="relative bg-[#0D0D12] py-24 px-6 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          {/* Badge */}
          <motion.div variants={headerVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium">
              Why Choose Us
              <svg
                className="w-4 h-4 text-purple-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            variants={headerVariants}
            className="text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight"
          >
            Glowing Testimonials
            <br />
            <span className=" text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              that Speak Volumes
            </span>
          </motion.h2>

          <motion.p
            variants={headerVariants}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Discover how Galaxy Office Automation is transforming workspaces
            around the world
          </motion.p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCardGalaxy
              key={index}
              title={testimonial.title}
              description={testimonial.description}
              name={testimonial.name}
              company={testimonial.company}
              avatar={testimonial.avatar}
              index={index}
            />
          ))}
        </motion.div>
      </div>

      {/* Background Gradient Effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-tl from-indigo-500/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}