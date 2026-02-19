
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A3D1E] text-[#F8F5F2] pt-24 pb-12 border-t border-[#D4AF37]/30">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-8">
              <div className="w-12 h-12 border-2 border-[#D4AF37] flex items-center justify-center rotate-45">
                <span className="text-[#D4AF37] -rotate-45 font-display text-xl">K</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[#D4AF37] font-display text-2xl tracking-wider">KCS</span>
                <span className="text-white text-[10px] tracking-[0.3em] uppercase opacity-60">Karachi</span>
              </div>
            </Link>
            <p className="text-white/60 font-light text-sm leading-relaxed mb-8">
              Establishing a legacy of honor, courage, and intellectual dominance since 1974. Proudly nurturing the next generation of leaders in Karachi.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-[#D4AF37] text-sm tracking-widest uppercase mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['The Frontier', 'The Legacy', 'The Academy', 'Admissions', 'The Corps Life'].map((link, i) => (
                <li key={i}>
                  <Link to="#" className="text-white/60 hover:text-[#D4AF37] text-sm font-light transition-colors duration-300">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-[#D4AF37] text-sm tracking-widest uppercase mb-8">Portal</h4>
            <ul className="space-y-4">
              {['Student Login', 'Staff Portal', 'Parent Connect', 'Alumni Network', 'Career Opportunities'].map((link, i) => (
                <li key={i}>
                  <Link to="#" className="text-white/60 hover:text-[#D4AF37] text-sm font-light transition-colors duration-300">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-[#D4AF37] text-sm tracking-widest uppercase mb-8">Newsletter</h4>
            <p className="text-white/60 text-sm font-light mb-6">Stay updated with the latest news from Karachi Cadet School.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Address"
                className="bg-transparent border border-white/20 px-4 py-3 text-sm focus:border-[#D4AF37] outline-none flex-grow"
              />
              <button className="bg-[#D4AF37] text-[#0A3D1E] px-4 hover:bg-white transition-colors">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-center md:text-left">
          <p className="text-white/40 text-[10px] tracking-widest uppercase">
            &copy; 2024 Karachi Cadet School. All Rights Reserved.
          </p>
          <div className="flex space-x-8 text-white/40 text-[10px] tracking-widest uppercase">
            <Link to="#" className="hover:text-[#D4AF37]">Privacy Policy</Link>
            <Link to="#" className="hover:text-[#D4AF37]">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
