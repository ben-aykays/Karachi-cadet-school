
import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, light = false }) => {
  return (
    <div className="flex flex-col items-center text-center mb-20">
      {subtitle && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center space-x-3 mb-4"
        >
          <div className="h-[1px] w-8 bg-[#D4AF37]/50"></div>
          <span className="font-display text-[10px] tracking-[0.5em] uppercase text-[#D4AF37]">
            {subtitle}
          </span>
          <div className="h-[1px] w-8 bg-[#D4AF37]/50"></div>
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className={`text-4xl md:text-6xl font-display mb-8 uppercase tracking-widest ${light ? 'text-[#F8F5F2]' : 'text-[#0A3D1E]'}`}
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 120 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
      />
    </div>
  );
};

export default SectionHeading;
