
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { AdmissionStep } from '../types';
import { Check, User, GraduationCap, FileUp, Send } from 'lucide-react';

const Admissions: React.FC = () => {
  const [step, setStep] = useState<AdmissionStep>(AdmissionStep.PERSONAL_INFO);

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 0));

  const steps = [
    { label: 'Personal', icon: <User size={20} /> },
    { label: 'Academic', icon: <GraduationCap size={20} /> },
    { label: 'Documents', icon: <FileUp size={20} /> },
    { label: 'Submit', icon: <Send size={20} /> },
  ];

  const inputStyle = "w-full p-4 bg-[#1A1A1A] border-b border-gray-800 focus:border-[#D4AF37] outline-none transition-colors text-[#F8F5F2] placeholder-gray-600";
  const labelStyle = "text-[10px] font-display uppercase tracking-widest text-[#D4AF37]";

  return (
    <div className="pt-32 pb-24 bg-[#050A05]">
      <section className="container mx-auto px-6 max-w-4xl">
        <SectionHeading title="Admissions Portal" subtitle="Apply For Session 2024-25" light />
        
        {/* Progress Bar */}
        <div className="mb-16 flex justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#D4AF37]/10 -translate-y-1/2 -z-10" />
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center">
              <div 
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500 bg-[#050A05] ${
                  step >= i ? 'border-[#D4AF37] text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.2)]' : 'border-gray-800 text-gray-700'
                }`}
              >
                {step > i ? <Check size={24} /> : s.icon}
              </div>
              <span className={`mt-4 font-display text-[10px] tracking-widest uppercase ${step >= i ? 'text-[#D4AF37]' : 'text-gray-700'}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Form Container */}
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0B1A0B] p-12 shadow-2xl gold-border"
        >
          {step === AdmissionStep.PERSONAL_INFO && (
            <div className="space-y-8">
              <h3 className="font-display text-xl text-[#F8F5F2] mb-8 border-b border-gray-800 pb-4 uppercase tracking-widest">Candidate Information</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className={labelStyle}>Full Name</label>
                  <input type="text" className={inputStyle} placeholder="Enter candidate's name" />
                </div>
                <div className="space-y-2">
                  <label className={labelStyle}>Father's Name</label>
                  <input type="text" className={inputStyle} />
                </div>
                <div className="space-y-2">
                  <label className={labelStyle}>Date of Birth</label>
                  <input type="date" className={inputStyle} />
                </div>
                <div className="space-y-2">
                  <label className={labelStyle}>Applying For Grade</label>
                  <select className={inputStyle}>
                    <option>Grade 6</option>
                    <option>Grade 7</option>
                    <option>Grade 8</option>
                    <option>Grade 9</option>
                    <option>1st Year (College)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === AdmissionStep.ACADEMIC_RECORD && (
            <div className="space-y-8">
              <h3 className="font-display text-xl text-[#F8F5F2] mb-8 border-b border-gray-800 pb-4 uppercase tracking-widest">Academic History</h3>
              <div className="space-y-8">
                <div className="space-y-2">
                  <label className={labelStyle}>Previous School Name</label>
                  <input type="text" className={inputStyle} />
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <label className={labelStyle}>Total Marks</label>
                    <input type="number" className={inputStyle} />
                  </div>
                  <div className="space-y-2">
                    <label className={labelStyle}>Obtained Marks</label>
                    <input type="number" className={inputStyle} />
                  </div>
                  <div className="space-y-2">
                    <label className={labelStyle}>Grade/Percentage</label>
                    <input type="text" className={inputStyle} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === AdmissionStep.DOCUMENT_UPLOAD && (
            <div className="space-y-8">
              <h3 className="font-display text-xl text-[#F8F5F2] mb-8 border-b border-gray-800 pb-4 uppercase tracking-widest">Required Documents</h3>
              <div className="grid gap-6">
                {['Birth Certificate (Copy)', 'Result Card', 'Father CNIC (Copy)', 'Passport Size Photo'].map((doc, i) => (
                  <div key={i} className="flex items-center justify-between p-6 border border-dashed border-gray-800 hover:border-[#D4AF37] transition-colors bg-[#050A05]">
                    <span className="font-display text-xs tracking-widest uppercase text-[#F8F5F2]/70">{doc}</span>
                    <label className="cursor-pointer bg-[#1A1A1A] px-6 py-2 font-display text-[10px] uppercase tracking-widest text-[#D4AF37] border border-[#D4AF37]/20 hover:bg-[#D4AF37] hover:text-[#0A3D1E] transition-colors">
                      Choose File
                      <input type="file" className="hidden" />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === AdmissionStep.REVIEW && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-[#0A3D1E]/30 text-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-8 gold-border">
                <Send size={40} />
              </div>
              <h3 className="font-display text-2xl text-[#F8F5F2] mb-4">Ready to Submit?</h3>
              <p className="text-[#F8F5F2]/50 max-w-sm mx-auto mb-12">
                Please review all your provided details before final submission. Incomplete applications will not be processed.
              </p>
              <button 
                onClick={() => alert('Application Submitted Successfully!')}
                className="px-12 py-4 bg-[#D4AF37] text-[#0A3D1E] font-display tracking-widest uppercase hover:bg-[#F8F5F2] transition-all shadow-[0_0_30px_rgba(212,175,55,0.3)]"
              >
                Submit Application
              </button>
            </div>
          )}

          {/* Navigation */}
          {step !== AdmissionStep.REVIEW && (
            <div className="mt-16 flex justify-between border-t border-gray-800 pt-8">
              <button 
                onClick={prevStep}
                disabled={step === 0}
                className={`px-8 py-3 font-display text-[10px] tracking-widest uppercase border border-gray-800 text-[#D4AF37] hover:bg-black/40 ${step === 0 ? 'opacity-30 cursor-not-allowed' : ''}`}
              >
                Back
              </button>
              <button 
                onClick={nextStep}
                className="px-8 py-3 bg-[#0A3D1E] text-[#D4AF37] font-display text-[10px] tracking-widest uppercase hover:bg-[#D4AF37] hover:text-[#0A3D1E] transition-all duration-300 shadow-xl"
              >
                Next Step
              </button>
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
};

export default Admissions;
