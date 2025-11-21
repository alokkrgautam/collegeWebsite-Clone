import React from 'react';
import { MapPin, Phone, Mail, ChevronRight, Facebook, Twitter, Youtube, Instagram, Shield } from 'lucide-react';

interface FooterProps {
  onShowWip?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onShowWip }) => {
  
  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onShowWip) onShowWip();
    else {
        const event = new CustomEvent('showWip');
        window.dispatchEvent(event);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t-4 border-emerald-600">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center">
                <span className="w-1 h-6 bg-emerald-500 mr-3 rounded-full"></span>
                Contact Us
            </h3>
            <div className="space-y-5 text-sm">
              <div className="flex items-start group">
                <div className="bg-slate-900 p-2.5 rounded-lg mr-3 group-hover:bg-emerald-900/30 transition border border-slate-800 group-hover:border-emerald-800">
                   <MapPin className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="leading-relaxed">
                  <strong className="text-slate-200 block mb-1">Government Engineering College</strong>
                  Campus at Bazidpur,<br/>
                  Sheikhpura, Bihar - 811105
                </p>
              </div>
              <div className="flex items-center group">
                <div className="bg-slate-900 p-2.5 rounded-lg mr-3 group-hover:bg-emerald-900/30 transition border border-slate-800 group-hover:border-emerald-800">
                   <Phone className="w-4 h-4 text-emerald-500" />
                </div>
                <p>+91-1234567890</p>
              </div>
              <div className="flex items-center group">
                <div className="bg-slate-900 p-2.5 rounded-lg mr-3 group-hover:bg-emerald-900/30 transition border border-slate-800 group-hover:border-emerald-800">
                   <Mail className="w-4 h-4 text-emerald-500" />
                </div>
                <a href="mailto:principal@gecsheikhpura.org.in" className="hover:text-white transition">principal@gecsheikhpura.org.in</a>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-3 mt-8">
               {[Facebook, Twitter, Youtube, Instagram].map((Icon, i) => (
                   <a key={i} href="#" onClick={handleLinkClick} className="p-2 bg-slate-900 rounded-lg hover:bg-emerald-600 hover:text-white transition border border-slate-800">
                       <Icon className="w-4 h-4" />
                   </a>
               ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
             <h3 className="text-white font-bold text-lg mb-6 flex items-center">
                <span className="w-1 h-6 bg-emerald-500 mr-3 rounded-full"></span>
                Important Links
             </h3>
             <ul className="space-y-3 text-sm">
                {['DST Bihar', 'Bihar Engineering University (BEU)', 'AICTE India', 'NPTEL / SWAYAM', 'Student Credit Card', 'National Scholarship Portal'].map((link) => (
                  <li key={link}>
                    <a href="#" onClick={handleLinkClick} className="flex items-center hover:text-emerald-400 transition group">
                      <ChevronRight className="w-3 h-3 mr-2 text-slate-600 group-hover:text-emerald-500 transition-transform group-hover:translate-x-1" /> {link}
                    </a>
                  </li>
                ))}
             </ul>
          </div>

          {/* Departments */}
          <div>
             <h3 className="text-white font-bold text-lg mb-6 flex items-center">
                <span className="w-1 h-6 bg-emerald-500 mr-3 rounded-full"></span>
                Academics
             </h3>
             <ul className="space-y-3 text-sm">
                {['Computer Science & Engg', 'Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Electronics & Comm. Engg.', 'Basic Science & Humanities'].map((dept) => (
                  <li key={dept}>
                    <a href="#" onClick={handleLinkClick} className="flex items-center hover:text-emerald-400 transition group">
                      <ChevronRight className="w-3 h-3 mr-2 text-slate-600 group-hover:text-emerald-500 transition-transform group-hover:translate-x-1" /> {dept}
                    </a>
                  </li>
                ))}
             </ul>
          </div>

          {/* Map */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center">
                <span className="w-1 h-6 bg-emerald-500 mr-3 rounded-full"></span>
                Locate Us
             </h3>
            <div className="w-full h-48 bg-slate-800 rounded-xl overflow-hidden border border-slate-800 shadow-lg group relative">
              {/* Updated to point to Bazidpur, Sheikhpura */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.0!2d85.855!3d25.132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3AGovernment%20Engineering%20College%20Sheikhpura!5e0!3m2!1sen!2sin&q=Government+Engineering+College+Sheikhpura+Bazidpur" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="GEC Sheikhpura Map Bazidpur"
                className="opacity-70 group-hover:opacity-100 transition duration-500 grayscale group-hover:grayscale-0"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col items-center text-xs text-slate-600 text-center">
          <div className="mb-4 max-w-3xl">
              <p className="flex items-center justify-center mb-2 text-slate-500 font-semibold">
                 <Shield className="w-3 h-3 mr-1" /> 
                 DISCLAIMER
              </p>
              <p className="leading-relaxed">
                Disclaimer: This website is a student-built demo project inspired by the official Government Engineering College Sheikhpura website. It is created purely for educational and portfolio purposes. This site is not affiliated with, endorsed by, or representing the official institution. All media and content used here are either placeholders or adapted for demonstration. For official information, please visit the authentic college website.
              </p>
          </div>
          <div className="flex space-x-6 mt-4">
            <a href="#" onClick={handleLinkClick} className="hover:text-emerald-400 transition">Privacy Policy</a>
            <a href="#" onClick={handleLinkClick} className="hover:text-emerald-400 transition">Terms of Use</a>
            <span className="text-slate-700">|</span>
            <p>Designed by <span className="text-emerald-500 font-medium">GEC IT Cell</span></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;