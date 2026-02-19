
import React from 'react';
import { motion } from 'framer-motion';

const Preloader: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0A3D1E]"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="w-32 h-32 mb-8"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-[#D4AF37]">
          <path d="M50 5 L90 25 L90 75 L50 95 L10 75 L10 25 Z" fill="none" stroke="#D4AF37" strokeWidth="2" />
          <text x="50" y="60" textAnchor="middle" fontSize="24" className="font-display">KCS</text>
        </svg>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-[#D4AF37] font-display text-xl tracking-[0.3em] uppercase"
      >
        Imperial Excellence
      </motion.h2>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ delay: 0.5, duration: 1.5, ease: 'easeInOut' }}
        className="h-[1px] bg-[#D4AF37] mt-4"
      />
    </motion.div>
  );
};

export default Preloader;
