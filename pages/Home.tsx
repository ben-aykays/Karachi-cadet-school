
import React from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS, COLORS } from '../constants';
import SectionHeading from '../components/SectionHeading';
import { ArrowRight, Shield, Target, Award, Users, CheckCircle2, Quote, Crosshair } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '../Assets/images/hero.webp';
import principalImage from '../Assets/images/principal.jpg';
import campusImage from '../Assets/images/school.webp';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden bg-[#050A05]">
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.05] }}
          transition={{ duration: 25, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          className="absolute inset-0 z-0"
        >
          <img
            src={heroImage}
            alt="Karachi Cadet School Campus"
            className="w-full h-full object-cover brightness-[0.25]"
          />
        </motion.div>
        
        {/* Radar Overlay Effect */}
        <div className="absolute inset-0 z-10 pointer-events-none opacity-[0.03]">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#D4AF37] rounded-full animate-ping" style={{ animationDuration: '4s' }}></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#D4AF37] rounded-full"></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-[#D4AF37] rounded-full"></div>
        </div>

        <div className="container mx-auto px-6 relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center space-x-4 mb-8">
              <div className="h-[1px] w-12 bg-[#D4AF37]"></div>
              <span className="text-[#D4AF37] font-display text-sm tracking-[0.8em] uppercase">Est. 1974</span>
              <div className="h-[1px] w-12 bg-[#D4AF37]"></div>
            </div>
            
            <h1 className="text-[#F8F5F2] text-6xl md:text-9xl font-display mb-10 leading-[0.9] text-shadow-elegant">
              <span className="block opacity-90">FORGING</span>
              <span className="italic font-serif text-[#D4AF37] drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">LEADERS</span>
            </h1>
            
            <p className="text-[#F8F5F2]/70 text-lg md:text-xl max-w-2xl mx-auto mb-14 font-light tracking-wide">
              The premier institution for military-grade discipline and academic brilliance in the heart of Karachi.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8">
              <Link to="/admissions" className="scanner-btn px-12 py-5 bg-[#D4AF37] text-[#0A3D1E] font-display text-xs tracking-[0.3em] uppercase hover:bg-white transition-all duration-500 shadow-2xl pulse-effect">
                Begin Commission
              </Link>
              <Link to="/about" className="px-12 py-5 border border-[#D4AF37]/50 text-[#D4AF37] font-display text-xs tracking-[0.3em] uppercase hover:bg-[#D4AF37] hover:text-[#0A3D1E] transition-all duration-500 backdrop-blur-md">
                View The Archive
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Tactical Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-20 opacity-50"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase mb-4 text-[#D4AF37]">Scroll to Command</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#D4AF37] to-transparent"></div>
        </motion.div>
      </section>

      {/* 2. Tactical Statistics */}
      <section className="py-24 bg-[#0A3D1E] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--gold)_0%,_transparent_70%)]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {ACHIEVEMENTS.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="text-[#D4AF37] text-5xl md:text-7xl font-display mb-4 group-hover:scale-110 transition-transform duration-500">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-white/60 font-display text-[10px] tracking-[0.5em] uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Imperial Code (Enhanced Values) */}
      <section className="py-32 bg-[#050A05] relative">
        <div className="container mx-auto px-6">
          <SectionHeading title="The Imperial Code" subtitle="Foundational Tenets" light />
          <div className="grid md:grid-cols-4 gap-1">
            {[
              { icon: <Shield className="w-8 h-8" />, title: "Honour", desc: "Upholding integrity as the highest form of character." },
              { icon: <Target className="w-8 h-8" />, title: "Discipline", desc: "The bridge between goal setting and achievement." },
              { icon: <Award className="w-8 h-8" />, title: "Excellence", desc: "Never settling for mediocrity in thought or action." },
              { icon: <Users className="w-8 h-8" />, title: "Brotherhood", desc: "Forging bonds that transcend time and distance." },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-12 bg-[#0B1A0B] border border-[#D4AF37]/10 hover:bg-[#0A3D1E] transition-all duration-700 group text-center relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                   <Crosshair size={100} className="text-[#D4AF37]" />
                </div>
                <div className="text-[#D4AF37] mb-8 flex justify-center group-hover:scale-125 transition-transform duration-500">
                  {value.icon}
                </div>
                <h4 className="text-[#F8F5F2] font-display text-lg mb-4 uppercase tracking-[0.2em]">{value.title}</h4>
                <p className="text-[#F8F5F2]/50 text-xs font-light leading-relaxed uppercase tracking-widest">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Principal's Dossier Section */}
      <section className="relative py-40 bg-[#0B1A0B] overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative group"
            >
              <div className="gold-border-double p-2 bg-[#050A05]">
                <img
                  src={principalImage}
                  alt="Principal"
                  className="w-full h-[650px] object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-[#0A3D1E] p-8 border border-[#D4AF37]/30 shadow-2xl z-20">
                 <p className="text-[#D4AF37] font-display text-xs tracking-widest uppercase mb-1">Rank & File</p>
                 <h4 className="text-white font-display text-xl uppercase tracking-tighter">Brigadier Sohail Ahmad</h4>
                 <p className="text-white/40 text-[10px] uppercase tracking-widest">HOC, Karachi Cadet School</p>
              </div>
            </motion.div>
            
            <div className="lg:w-1/2">
              <SectionHeading title="Command Address" subtitle="From the HOC" light />
              <div className="space-y-8 mt-12">
                <p className="text-[#D4AF37] font-serif italic text-3xl leading-snug">
                  "Leadership is not a title; it is a weight of character. Here, we build the foundations that support that weight."
                </p>
                <p className="text-[#F8F5F2]/70 text-lg font-light leading-relaxed">
                  For half a century, Karachi Cadet School has served as the vanguard of academic discipline. We don't just educate; we prepare young minds for the strategic challenges of a global future.
                </p>
                <div className="pt-8 flex space-x-12">
                   <div>
                      <h5 className="text-[#D4AF37] font-display text-sm tracking-widest mb-2 uppercase">Vision</h5>
                      <p className="text-white/40 text-xs tracking-widest uppercase">National Dominance</p>
                   </div>
                   <div>
                      <h5 className="text-[#D4AF37] font-display text-sm tracking-widest mb-2 uppercase">Duty</h5>
                      <p className="text-white/40 text-xs tracking-widest uppercase">Selfless Service</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Tactical Map Quickview */}
      <section className="py-32 bg-[#050A05]">
        <div className="container mx-auto px-6">
           <div className="bg-[#0B1A0B] border border-[#D4AF37]/20 p-1">
              <div className="relative h-[400px] overflow-hidden group">
                 <img src={campusImage} className="w-full h-full object-cover brightness-[0.3] grayscale" />
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
                    <span className="text-[#D4AF37] font-display text-xs tracking-[0.5em] uppercase mb-4">Strategic Location</span>
                    <h3 className="text-white font-display text-4xl mb-8 uppercase tracking-widest">Malir Cantonment Operations</h3>
                    <Link to="/campus" className="px-10 py-4 border border-[#D4AF37] text-[#D4AF37] font-display text-[10px] tracking-widest uppercase hover:bg-[#D4AF37] hover:text-[#0A3D1E] transition-all">
                       Initialize Map View
                    </Link>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 6. Elite CTA Final */}
      <section className="py-32 bg-gradient-to-b from-[#0A3D1E] to-[#050A05] relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[#F8F5F2] text-5xl md:text-7xl font-display mb-10 leading-none">JOIN THE <br/><span className="text-[#D4AF37] italic">VANGUARD</span></h2>
            <p className="text-[#F8F5F2]/60 text-lg mb-16 font-light max-w-2xl mx-auto uppercase tracking-widest leading-loose">
              Limited slots available for Academic Year 2024-25. <br/>Only the resilient need apply.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <Link to="/admissions" className="px-14 py-6 bg-[#D4AF37] text-[#0A3D1E] font-display text-[10px] tracking-[0.4em] uppercase hover:bg-white transition-all shadow-[0_0_50px_rgba(212,175,55,0.2)]">
                Apply for Commission
              </Link>
              <Link to="/campus" className="px-14 py-6 border border-white/20 text-white font-display text-[10px] tracking-[0.4em] uppercase hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all">
                Book Campus Survey
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;
