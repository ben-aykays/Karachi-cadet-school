
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { BookOpen, FlaskConical, Globe } from 'lucide-react';
import classroomImage from '../Assets/images/classroom.webp';
import scienceLabImage from '../Assets/images/science-lab.jpg';
import collegeImage from '../Assets/images/gallery1.webp';
import professorImage from '../Assets/images/professor.png';
import missImage from '../Assets/images/miss.png';
import shamimImage from '../Assets/images/shamim.png';
import gyImage from '../Assets/images/gy.png';

const Academics: React.FC = () => {
  const [activeTab, setActiveTab] = useState('junior');

  const wings = [
    {
      id: 'junior',
      name: 'Junior Wing',
      range: 'Grade 6 - 8',
      desc: 'Building foundational concepts with a focus on cognitive development and language proficiency.',
      subjects: ['Mathematics', 'General Science', 'Languages', 'Arts'],
      icon: <Globe className="w-12 h-12" />,
      img: classroomImage
    },
    {
      id: 'senior',
      name: 'Senior Wing',
      range: 'Grade 9 - 10',
      desc: 'SSC Board preparation with emphasis on STEM and competitive reasoning.',
      subjects: ['Physics', 'Chemistry', 'Biology', 'Computer Science'],
      icon: <FlaskConical className="w-12 h-12" />,
      img: scienceLabImage
    },
    {
      id: 'college',
      name: 'College Wing',
      range: 'HSSC / F.Sc',
      desc: 'Advanced higher secondary education specializing in Pre-Engineering and Pre-Medical tracks.',
      subjects: ['Applied Math', 'Organic Chemistry', 'Molecular Bio', 'Statistics'],
      icon: <BookOpen className="w-12 h-12" />,
      img: collegeImage
    }
  ];

  const facultyMembers = [
    { name: 'Prof. Alexander Smith', role: 'HOD Physics', img: professorImage },
    { name: 'Dr. Maria Khan', role: 'HOD Biology', img: missImage },
    { name: 'Maj. (R) Hassan Jalil', role: 'HOD Social Sciences', img: shamimImage },
    { name: 'Ms. Sarah Ahmed', role: 'HOD English', img: gyImage },
  ];

  return (
    <div className="pt-32 bg-[#050A05]">
      <section className="container mx-auto px-6 mb-24">
        <SectionHeading title="The Academy" subtitle="Academic Excellence" light />
        
        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {wings.map((wing) => (
            <button
              key={wing.id}
              onClick={() => setActiveTab(wing.id)}
              className={`px-8 py-4 font-display text-sm tracking-[0.2em] uppercase transition-all duration-300 border-b-2 ${
                activeTab === wing.id ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-[#F8F5F2]/30 hover:text-[#F8F5F2]/80'
              }`}
            >
              {wing.name}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="max-w-6xl mx-auto min-h-[500px]">
          <AnimatePresence mode="wait">
            {wings.map((wing) => wing.id === activeTab && (
              <motion.div
                key={wing.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="grid md:grid-cols-2 gap-16 items-center"
              >
                <div>
                  <div className="text-[#D4AF37] mb-8">{wing.icon}</div>
                  <h3 className="text-[#F8F5F2] font-display text-4xl mb-4">{wing.name}</h3>
                  <span className="text-[#D4AF37] font-display text-sm tracking-widest uppercase mb-8 block">{wing.range}</span>
                  <p className="text-[#F8F5F2]/80 text-lg leading-relaxed mb-12 font-light">
                    {wing.desc}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-6">
                    {wing.subjects.map((sub, i) => (
                      <div key={i} className="flex items-center space-x-3 text-[#F8F5F2]/50">
                        <div className="w-2 h-2 bg-[#D4AF37] rotate-45" />
                        <span className="font-display text-[10px] tracking-widest uppercase">{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="relative group">
                  <div className="gold-border-double p-2 bg-[#0B1A0B]">
                    <img
                      src={wing.img}
                      alt={wing.name}
                      className="w-full h-[450px] object-cover grayscale brightness-[0.4] group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-full h-full border border-[#D4AF37]/10 -z-10" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Faculty Highlight */}
      <section className="py-24 bg-[#0B1A0B] text-[#F8F5F2] border-t border-[#D4AF37]/10">
        <div className="container mx-auto px-6 text-center">
          <SectionHeading title="Distinguished Faculty" subtitle="Mentorship" light />
          <p className="max-w-2xl mx-auto text-lg opacity-80 mb-16 font-light">
            Our faculty consists of former military officers and subject-matter experts who bring a wealth of experience and pedagogical innovation to the classroom.
          </p>
          <div className="grid md:grid-cols-4 gap-8">
            {facultyMembers.map((member, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative overflow-hidden mb-6 gold-border-double">
                  <img src={member.img} alt={member.name} className="w-full h-80 object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" />
                  <div className="absolute inset-0 border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/30 transition-all duration-500 m-2" />
                </div>
                <h5 className="font-display text-[#D4AF37] text-sm tracking-widest uppercase">{member.name}</h5>
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
