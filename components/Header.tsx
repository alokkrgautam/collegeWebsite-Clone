import React, { useState } from 'react';
import { Phone, Mail, Facebook, Twitter, Linkedin, Search, Moon, Sun, Mic, GraduationCap, LogOut, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onSearch: (query: string) => void;
  onNavigate: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode, onSearch, onNavigate, user, onLogout }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const startVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-IN';
      
      setIsListening(true);
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        onSearch(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert("Voice search is not supported in this browser.");
    }
  };

  return (
    <header className={`w-full shadow-sm border-t-[6px] border-emerald-600 transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
      {/* Top Bar */}
      <div className={`text-[11px] md:text-xs py-2 ${darkMode ? 'bg-slate-950 text-slate-300' : 'bg-slate-100 text-slate-600 border-b border-slate-200'}`}>
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-2 md:mb-0">
            <a href="mailto:principal@gecsheikhpura.org.in" className="flex items-center hover:text-emerald-600 transition">
              <Mail className="w-3 h-3 mr-1.5" /> principal@gecsheikhpura.org.in
            </a>
            <a href="tel:+911234567890" className="flex items-center hover:text-emerald-600 transition">
              <Phone className="w-3 h-3 mr-1.5" /> +91-1234567890
            </a>
          </div>
          <div className="flex items-center space-x-4">
             <div className="flex space-x-3 border-r border-slate-300 dark:border-slate-700 pr-4 mr-1">
                <a href="#" className="hover:text-blue-600 transition" aria-label="Facebook"><Facebook className="w-3 h-3" /></a>
                <a href="#" className="hover:text-blue-400 transition" aria-label="Twitter"><Twitter className="w-3 h-3" /></a>
                <a href="#" className="hover:text-blue-700 transition" aria-label="LinkedIn"><Linkedin className="w-3 h-3" /></a>
             </div>
             <div className="flex space-x-3 font-medium items-center">
                {user ? (
                  <div className="flex items-center space-x-3">
                    <span className="hidden sm:inline text-emerald-600 font-bold flex items-center cursor-pointer" onClick={() => onNavigate('dashboard')}>
                       <UserIcon className="w-3 h-3 mr-1" /> {user.name}
                    </span>
                    <span>|</span>
                    <button onClick={onLogout} className="hover:text-red-500 transition flex items-center text-red-600 dark:text-red-400">
                       <LogOut className="w-3 h-3 mr-1" /> Logout
                    </button>
                  </div>
                ) : (
                  <button onClick={() => onNavigate('login')} className="hover:text-emerald-600 transition flex items-center">
                    Login
                  </button>
                )}
                
                {!user && <span>|</span>}
                
                <button onClick={toggleDarkMode} className="hover:text-emerald-600 transition flex items-center" aria-label="Toggle Dark Mode">
                  {darkMode ? <Sun className="w-3 h-3 mr-1" /> : <Moon className="w-3 h-3 mr-1" />}
                  {darkMode ? 'Light' : 'Dark'}
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logos & Titles */}
          <div className="flex items-center w-full md:w-auto justify-center md:justify-start space-x-4 cursor-pointer group" onClick={() => onNavigate('home')}>
             {/* College Logo */}
            <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 transition-transform group-hover:scale-105 relative">
               <img 
                 src="https://upload.wikimedia.org/wikipedia/commons/9/99/Emblem_of_Bihar.svg" 
                 alt="College Logo" 
                 className="w-full h-full object-contain drop-shadow-sm"
                 onError={(e) => {
                     // Fallback to placeholder if main image fails
                     e.currentTarget.src = "https://ui-avatars.com/api/?name=GEC&background=047857&color=fff&size=128&font-size=0.33&bold=true";
                 }}
               />
            </div>
            
            {/* Text Content */}
            <div className="text-center md:text-left">
              <h2 className={`text-xl md:text-3xl font-extrabold uppercase tracking-tight leading-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Government Engineering College
              </h2>
              <h3 className="text-lg md:text-xl font-bold text-emerald-600 hindi-text leading-tight mt-0.5">
                राजकीय अभियंत्रण महाविद्यालय, शेखपुरा
              </h3>
              <p className={`text-[10px] md:text-xs mt-1 font-semibold uppercase tracking-wide flex items-center justify-center md:justify-start ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                <GraduationCap className="w-3 h-3 mr-1" /> (Under Dept. of Science & Technology, Govt. of Bihar)
              </p>
            </div>
          </div>
          
          {/* Right Side: Search */}
          <div className="hidden lg:flex items-center gap-6">
             <form onSubmit={handleSearchSubmit} className="relative group">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..." 
                  className={`pl-4 pr-16 py-2 border rounded-full text-sm focus:outline-none w-64 transition-all shadow-sm ${darkMode ? 'bg-slate-800 border-slate-700 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500' : 'bg-gray-50 border-gray-200 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'}`}
                />
                <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center space-x-1">
                   <button type="button" onClick={startVoiceSearch} className={`p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 ${isListening ? 'text-red-500 animate-pulse' : 'text-slate-400'}`}>
                     <Mic className="w-4 h-4" />
                   </button>
                   <button type="submit" className="p-1.5 rounded-full bg-emerald-600 text-white hover:bg-emerald-700 shadow-md transform hover:scale-105 transition">
                     <Search className="w-4 h-4" />
                   </button>
                </div>
             </form>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;