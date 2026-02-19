
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { HISTORY_TIMELINE, COLORS } from '../constants';
import { Award, Target, Eye } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-32 bg-[#0D0D0D]">
      {/* Intro */}
      <section className="container mx-auto px-6 mb-24">
        <SectionHeading title="The Legacy" subtitle="History & Vision" light />
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-2xl font-serif italic text-[#F8F5F2]/80 leading-relaxed">
            Karachi Cadet School is more than an institution; it is a repository of history, a crucible of character, and a gateway to the elite leadership of Pakistan.
          </p>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="bg-[#151515] py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 border border-[#C5A059]/30 bg-black/40 backdrop-blur-sm group hover:border-[#C5A059] transition-colors duration-500"
          >
            <Target className="text-[#C5A059] mb-8 w-16 h-16" />
            <h3 className="text-[#C5A059] font-display text-2xl mb-6">Our Mission</h3>
            <p className="text-[#F8F5F2]/80 text-lg leading-relaxed font-light">
              To provide quality education in a highly disciplined environment that fosters physical robustness, intellectual brilliance, and unwavering moral character.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 border border-[#C5A059]/30 bg-black/40 backdrop-blur-sm group hover:border-[#C5A059] transition-colors duration-500"
          >
            <Eye className="text-[#C5A059] mb-8 w-16 h-16" />
            <h3 className="text-[#C5A059] font-display text-2xl mb-6">Our Vision</h3>
            <p className="text-[#F8F5F2]/80 text-lg leading-relaxed font-light">
              To remain the premier leadership forge in Pakistan, producing citizens of caliber who lead with distinction in all fields of national endeavor.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 bg-[#0D0D0D]">
        <div className="container mx-auto px-6">
          <SectionHeading title="Chronicle of Excellence" subtitle="Timeline" light />
          
          <div className="relative max-w-5xl mx-auto py-12">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#C5A059]/30 -translate-x-1/2 hidden md:block" />
            
            {HISTORY_TIMELINE.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col md:flex-row items-center mb-24 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Year Bubble */}
                <div className="absolute left-1/2 -translate-x-1/2 w-16 h-16 bg-[#4A0404] border-2 border-[#C5A059] rounded-full flex items-center justify-center z-10 hidden md:flex">
                  <span className="text-[#C5A059] font-display text-sm">{item.year}</span>
                </div>
                
                {/* Content */}
                <div className={`md:w-1/2 p-8 ${index % 2 === 0 ? 'md:pl-16 text-right' : 'md:pr-16'}`}>
                  <span className="text-[#C5A059] font-display text-xl mb-2 block md:hidden">{item.year}</span>
                  <h4 className="text-[#F8F5F2] font-display text-2xl mb-4">{item.title}</h4>
                  <p className="text-[#F8F5F2]/60 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
