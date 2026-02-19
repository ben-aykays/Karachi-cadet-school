
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import L from 'leaflet';
import quadImage from '../Assets/images/school.webp';
import stemLabImage from '../Assets/images/science-lab.jpg';
import poolImage from '../Assets/images/play.jpg';
import auditoriumImage from '../Assets/images/events.webp';
import equestrianImage from '../Assets/images/ground.webp';
import messImage from '../Assets/images/assembly.webp';

const Campus: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  const facilities = [
    { title: 'The Historic Quad', img: quadImage, desc: 'The heart of KCS architecture.' },
    { title: 'STEM Labs', img: stemLabImage, desc: 'Cutting-edge scientific research center.' },
    { title: 'Recreation Pool', img: poolImage, desc: 'Cadet recreation and aquatic training zone.' },
    { title: 'Auditorium', img: auditoriumImage, desc: 'Seating for 1200+ guests for formal events.' },
    { title: 'Parade Grounds', img: equestrianImage, desc: 'Vast grounds for cadet drills and parades.' },
    { title: 'Cadet Mess', img: messImage, desc: 'Where discipline meets culinary heritage.' },
  ];

  const campusLocations = [
    // Administrative
    { category: 'Administrative', name: 'Admin Block', coords: [24.9180, 67.1950] as [number, number], info: 'Central Administrative Offices & Principal’s Secretariat' },
    { category: 'Administrative', name: 'Principal’s Residence', coords: [24.9175, 67.1945] as [number, number], info: 'Official residence of the Principal' },
    
    // Academic
    { category: 'Academic', name: 'Senior Wing', coords: [24.9192, 67.1942] as [number, number], info: 'Grades 9-10 & Higher Secondary Wings' },
    { category: 'Academic', name: 'Junior Wing', coords: [24.9195, 67.1955] as [number, number], info: 'Foundational concept building (Grades 6-8)' },
    { category: 'Academic', name: 'STEM Research Centre', coords: [24.9200, 67.1948] as [number, number], info: 'Advanced science and robotics laboratory' },
    { category: 'Academic', name: 'Central Library', coords: [24.9188, 67.1958] as [number, number], info: 'Housing over 50,000 scholarly volumes' },

    // Dormitories
    { category: 'Dormitory', name: 'Jinnah House', coords: [24.9172, 67.1965] as [number, number], info: 'Senior Cadet Dormitories (Yellow Badge)' },
    { category: 'Dormitory', name: 'Iqbal House', coords: [24.9168, 67.1960] as [number, number], info: 'Junior Cadet Dormitories (Green Badge)' },
    { category: 'Dormitory', name: 'Liaquat House', coords: [24.9165, 67.1970] as [number, number], info: 'Cadet Residential Wing (Blue Badge)' },

    // Sports
    { category: 'Sports', name: 'Sports Complex', coords: [24.9205, 67.1970] as [number, number], info: 'Olympic Pool & Multi-purpose Gymnasium' },
    { category: 'Sports', name: 'Equestrian Center', coords: [24.9215, 67.1935] as [number, number], info: 'Horse Riding Academy & Stables' },
    { category: 'Sports', name: 'Main Parade Ground', coords: [24.9210, 67.1955] as [number, number], info: 'Drill Grounds and Formal Ceremonies' },
    { category: 'Sports', name: 'Football Stadium', coords: [24.9220, 67.1965] as [number, number], info: 'International Standard Pitch' },
    
    // Messing
    { category: 'Dining', name: 'Cadet Mess Hall', coords: [24.9185, 67.1960] as [number, number], info: 'Central Dining and Etiquette Hall' }
  ];

  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current) {
      // Initialize Map
      mapRef.current = L.map(mapContainerRef.current, {
        center: [24.919, 67.195],
        zoom: 16,
        scrollWheelZoom: false,
        zoomControl: false // Custom placement later
      });

      L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);

      // Add Dark Theme Tile Layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }).addTo(mapRef.current);

      // Define Custom Marker Icon
      const customIcon = L.divIcon({
        html: `<div class="w-4 h-4 bg-[#C5A059] border-2 border-[#4A0404] rotate-45 shadow-[0_0_15px_rgba(197,160,89,0.4)]"></div>`,
        className: 'custom-marker',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });

      // Add Markers
      campusLocations.forEach(loc => {
        const marker = L.marker(loc.coords, { icon: customIcon }).addTo(mapRef.current!);
        marker.bindPopup(`
          <div class="p-3 min-w-[150px]">
            <span class="text-[#C5A059] text-[8px] uppercase tracking-[0.3em] font-display block mb-1 opacity-60">${loc.category}</span>
            <h4 class="font-display text-[#C5A059] text-base border-b border-[#C5A059]/20 pb-1 mb-2">${loc.name}</h4>
            <p class="text-[10px] uppercase tracking-widest text-[#F8F5F2] font-light leading-relaxed opacity-90">${loc.info}</p>
          </div>
        `);
      });
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className="pt-32 bg-[#0D0D0D]">
      <section className="container mx-auto px-6 mb-24">
        <SectionHeading title="Karachi Campus" subtitle="Our Majestic Home" light />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {facilities.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden mb-6 rounded-sm gold-border">
                <img src={f.img} alt={f.title} className="w-full h-80 object-cover grayscale brightness-50 hover:brightness-100 hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white border-b border-[#C5A059] pb-2 font-display uppercase tracking-widest">Explore</span>
                </div>
              </div>
              <h4 className="font-display text-[#C5A059] text-xl mb-2">{f.title}</h4>
              <p className="text-[#F8F5F2]/50 font-light text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Tactical Map Header */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-end gap-4">
          <div>
            <span className="text-[#C5A059] font-display text-xs tracking-[0.4em] uppercase mb-2 block">Tactical Overview</span>
            <h3 className="text-[#F8F5F2] text-3xl font-display uppercase tracking-widest">Interactive Campus Grid</h3>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
             {['Academic', 'Dormitory', 'Sports', 'Administrative'].map((cat) => (
               <div key={cat} className="flex items-center space-x-2 whitespace-nowrap bg-[#151515] px-3 py-1 border border-gray-800 rounded-full">
                 <div className="w-2 h-2 bg-[#C5A059] rotate-45"></div>
                 <span className="text-[10px] uppercase tracking-widest text-[#F8F5F2]/60 font-display">{cat}</span>
               </div>
             ))}
          </div>
        </div>

        {/* Map Section */}
        <div className="relative group gold-border shadow-2xl overflow-hidden mb-24">
          <div 
            ref={mapContainerRef} 
            className="w-full h-[600px] bg-[#0D0D0D] z-0"
            style={{ minHeight: '600px' }}
          ></div>
          
          {/* Decorative Map Overlays */}
          <div className="absolute top-6 left-6 z-[500] pointer-events-none hidden md:block">
            <div className="bg-[#151515]/95 px-6 py-4 border border-[#C5A059]/40 backdrop-blur-xl flex items-center space-x-4">
              <div className="p-3 bg-[#4A0404]/30 border border-[#C5A059]/20 text-[#C5A059]">
                <Navigation size={20} className="animate-pulse" />
              </div>
              <div>
                <p className="font-display text-[10px] tracking-[0.3em] uppercase text-[#C5A059]">Strategic Location</p>
                <p className="text-[14px] text-white/90 font-serif italic">Malir Cantonment Tactical Zone</p>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-6 left-6 z-[500] pointer-events-none hidden lg:block">
            <div className="bg-[#151515]/90 px-4 py-3 border border-gray-800 text-[9px] tracking-[0.2em] uppercase text-[#F8F5F2]/40 font-display leading-relaxed">
              System State: Operational<br/>
              Coordinate Resolution: 1.0m<br/>
              Last Updated: 2024.10.24
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid lg:grid-cols-2 gap-16 items-start bg-[#151515] p-12 shadow-2xl gold-border mb-24">
          <div>
            <h3 className="font-display text-2xl text-[#F8F5F2] mb-8 uppercase tracking-widest">Connect With Us</h3>
            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="p-4 bg-[#0D0D0D] text-[#C5A059] border border-[#C5A059]/30 group-hover:bg-[#C5A059] group-hover:text-[#0D0D0D] transition-all duration-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="font-display text-sm uppercase tracking-widest text-[#C5A059] mb-1">Campus Headquarters</h5>
                  <p className="text-[#F8F5F2]/60 font-light">G-Block, Malir Cantonment, Karachi, Sindh, Pakistan</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6 group">
                <div className="p-4 bg-[#0D0D0D] text-[#C5A059] border border-[#C5A059]/30 group-hover:bg-[#C5A059] group-hover:text-[#0D0D0D] transition-all duration-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-display text-sm uppercase tracking-widest text-[#C5A059] mb-1">Operations Line</h5>
                  <p className="text-[#F8F5F2]/60 font-light">+92 (021) 12345678 / +92 (021) 87654321</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="p-4 bg-[#0D0D0D] text-[#C5A059] border border-[#C5A059]/30 group-hover:bg-[#C5A059] group-hover:text-[#0D0D0D] transition-all duration-500">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="font-display text-sm uppercase tracking-widest text-[#C5A059] mb-1">Official Registry</h5>
                  <p className="text-[#F8F5F2]/60 font-light">registry@kcs.edu.pk | admissions@kcs.edu.pk</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="p-4 bg-[#0D0D0D] text-[#C5A059] border border-[#C5A059]/30 group-hover:bg-[#C5A059] group-hover:text-[#0D0D0D] transition-all duration-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h5 className="font-display text-sm uppercase tracking-widest text-[#C5A059] mb-1">Guard Post Hours</h5>
                  <p className="text-[#F8F5F2]/60 font-light">24/7 Surveillance | Visitation: 08:00 AM - 04:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-10 border border-gray-800 bg-[#0D0D0D] relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4">
                <MapPin size={40} className="text-[#C5A059] opacity-10" />
             </div>
             <h4 className="font-display text-xl text-[#F8F5F2] mb-6 uppercase tracking-widest">Visit Procedures</h4>
             <ul className="space-y-4 text-xs tracking-widest uppercase text-[#F8F5F2]/40 leading-relaxed font-light">
                <li className="flex items-center space-x-3">
                  <div className="w-1.5 h-1.5 bg-[#C5A059] rotate-45"></div>
                  <span>Valid CNIC mandatory for entry</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-1.5 h-1.5 bg-[#C5A059] rotate-45"></div>
                  <span>Prior appointment required via Registry</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-1.5 h-1.5 bg-[#C5A059] rotate-45"></div>
                  <span>Vehicles subject to Malir Cantt security checks</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-1.5 h-1.5 bg-[#C5A059] rotate-45"></div>
                  <span>Photography prohibited in sensitive zones</span>
                </li>
             </ul>
             <button className="mt-12 w-full py-4 bg-[#4A0404] text-[#C5A059] font-display text-[10px] tracking-[0.3em] uppercase hover:bg-[#C5A059] hover:text-[#0D0D0D] transition-all duration-500">
                Generate Visitor QR
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Campus;
