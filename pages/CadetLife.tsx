
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { ShieldCheck, Music, Dumbbell, Coffee, Target, Users } from 'lucide-react';
import assemblyImage from '../Assets/images/assembly.webp';
import scienceLabImage from '../Assets/images/science-lab.jpg';
import groundImage from '../Assets/images/ground.webp';
import trainingImage from '../Assets/images/training.webp';
import eventsImage from '../Assets/images/events.webp';

const CadetLife: React.FC = () => {
  const activities = [
    { title: 'Morning Drills', icon: <Target />, desc: 'Building resilience at dawn.' },
    { title: 'Academic Force', icon: <ShieldCheck />, desc: 'STEM integration & strategic pedagogy.' },
    { title: 'Equestrian Elite', icon: <Dumbbell />, desc: 'Legacy of cavalry skills.' },
    { title: 'Officer Dining', icon: <Coffee />, desc: 'Formal etiquette and messes.' },
  ];

  const galleryImages = [
    { url: assemblyImage, size: 'col-span-2 row-span-2', label: 'Morning Assembly' },
    { url: scienceLabImage, size: 'col-span-2 row-span-1', label: 'STEM Lab' },
    { url: trainingImage, size: 'col-span-1 row-span-1', label: 'Training' },
    { url: groundImage, size: 'col-span-1 row-span-1', label: 'Parade Ground' },
    { url: eventsImage, size: 'col-span-2 row-span-1', label: 'Events' },
  ];

  return (
    <div className="pt-32 bg-[#050A05]">
      <section className="container mx-auto px-6 mb-32">
        <SectionHeading title="The Corps Life" subtitle="Tradition & Resilience" light />
        
        {/* Cinematic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px] mb-40">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`${img.size} relative group overflow-hidden gold-border-double`}
            >
              <img
                src={img.url}
                alt={img.label}
                className="w-full h-full object-cover grayscale brightness-[0.4] group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <span className="text-[#D4AF37] font-display text-2xl tracking-[0.2em] uppercase">{img.label}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tactical Pillars */}
        <div className="grid md:grid-cols-4 gap-16 mb-40">
          {activities.map((act, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group p-10 bg-[#0B1A0B] border border-white/5 hover:border-[#D4AF37]/40 transition-all"
            >
              <div className="w-20 h-20 bg-[#050A05] border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center mx-auto mb-8 rotate-45 group-hover:bg-[#0A3D1E] group-hover:border-[#D4AF37] transition-all duration-500">
                <div className="-rotate-45">{act.icon}</div>
              </div>
              <h4 className="text-white font-display text-lg mb-4 uppercase tracking-widest">{act.title}</h4>
              <p className="text-white/40 text-[10px] font-light uppercase tracking-[0.2em] leading-loose">{act.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Panoramic Quote Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <motion.div 
           initial={{ scale: 1.2 }}
           whileInView={{ scale: 1 }}
           transition={{ duration: 1.5 }}
           className="absolute inset-0 z-0"
        >
          <img
            src={trainingImage}
            alt="Cadet Routine"
            className="w-full h-full object-cover brightness-[0.15]"
          />
        </motion.div>
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <SectionHeading title="Forge Your Will" subtitle="The Mandate" light />
          <p className="text-white text-3xl font-serif italic mb-12 leading-relaxed opacity-90">
            "We do not rise to the level of our expectations, we fall to the level of our training."
          </p>
          <div className="h-[1px] w-24 bg-[#D4AF37] mx-auto"></div>
        </div>
      </section>
    </div>
  );
};

export default CadetLife;
