import React, { useState } from 'react';
import { Menu, X, ChevronDown, Home } from 'lucide-react';
import { PageType } from '../types';

interface NavbarProps {
  onNavigate: (page: PageType, param?: string, section?: string) => void;
  isLoggedIn?: boolean;
  onShowWip?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, isLoggedIn, onShowWip }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Mock handling for undefined onShowWip to prevent crashes
  const handleWip = () => {
    if (onShowWip) onShowWip();
    else {
        const event = new CustomEvent('showWip');
        window.dispatchEvent(event);
    }
  };

  const navItems = [
    { label: 'Home', id: 'home', page: 'home' },
    ...(isLoggedIn ? [{ label: 'Dashboard', id: 'dashboard', page: 'dashboard' }] : []),
    { label: 'About', id: 'about', page: 'home', section: 'about-section' },
    { label: 'Departments', id: 'depts', subItems: [
      { label: 'Computer Science & Engg', id: 'cse', page: 'department', param: 'cse' },
      { label: 'Civil Engineering', id: 'civil', page: 'department', param: 'civil' },
      { label: 'Mechanical Engineering', id: 'mechanical', page: 'department', param: 'mechanical' },
      { label: 'Electrical Engineering', id: 'electrical', page: 'department', param: 'electrical' },
      { label: 'Electronics & Comm.', id: 'electronics', page: 'department', param: 'electronics' }
    ] },
    { label: 'Admissions', id: 'admission', subItems: [
        { label: 'Admission Procedure', id: 'proc', wip: true },
        { label: 'Fee Structure', id: 'fee', wip: true },
        { label: 'BCECE Board', id: 'bcece', wip: true }
    ]},
    { label: 'Placements', id: 'placement', page: 'placement' },
    { label: 'Events', id: 'events', page: 'notices' },
    { label: 'Student Corner', id: 'student', subItems: [
      { label: 'Check Results', id: 'results', page: 'results' },
      { label: 'Student Login', id: 'login', page: 'login' },
      { label: 'Syllabus', id: 'syllabus', wip: true }
    ] },
    { label: 'Contact', id: 'contact', page: 'contact' },
  ];

  const toggleDropdown = (id: string) => {
    if (activeDropdown === id) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(id);
    }
  };

  const handleNavClick = (item: any) => {
    if (item.wip) {
        handleWip();
    } else if (item.page) {
      onNavigate(item.page as PageType, item.param, item.section);
      setIsOpen(false);
      setActiveDropdown(null);
    }
  };

  return (
    <nav className="bg-slate-800 text-white shadow-lg sticky top-0 z-50 border-b-4 border-emerald-500 print:hidden font-sans">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-14">
          
          {/* Home Icon / Mobile Brand */}
          <div className="flex items-center">
            <button onClick={() => onNavigate('home')} className="p-2 hover:bg-slate-700 rounded transition text-emerald-400 hover:text-white">
               <Home className="w-5 h-5" />
            </button>
            <span className="md:hidden ml-2 font-bold text-sm tracking-wide">GEC Sheikhpura</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-1 h-full">
            {navItems.map((item) => (
              <div key={item.id} className="relative group h-full flex items-center">
                <button 
                  onClick={() => !item.subItems && handleNavClick(item)}
                  className={`px-4 py-2 text-sm font-medium hover:bg-slate-700 hover:text-emerald-400 rounded-sm flex items-center h-full transition tracking-wide uppercase ${item.id === 'dashboard' ? 'text-emerald-400 font-bold' : ''}`}
                >
                  {item.label}
                  {item.subItems && <ChevronDown className="w-3 h-3 ml-1 opacity-70" />}
                </button>
                
                {/* Dropdown */}
                {item.subItems && (
                  <div className="absolute top-full left-0 w-60 bg-white text-gray-800 shadow-2xl rounded-b-lg hidden group-hover:block border-t-4 border-emerald-500 transform origin-top transition-all duration-200 z-50">
                    {item.subItems.map((sub, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => handleNavClick(sub)}
                        className="block w-full text-left px-5 py-3 text-sm hover:bg-emerald-50 border-b border-gray-100 last:border-0 hover:text-emerald-700 transition-colors"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-slate-700 rounded">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-700 absolute w-full shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <div key={item.id}>
                <button 
                  onClick={() => item.subItems ? toggleDropdown(item.id) : handleNavClick(item)}
                  className="w-full text-left block px-4 py-3 rounded-md text-base font-medium hover:bg-slate-800 hover:text-emerald-400 flex justify-between items-center border-b border-slate-800"
                >
                  {item.label}
                  {item.subItems && <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.id ? 'rotate-180' : ''}`} />}
                </button>
                {item.subItems && activeDropdown === item.id && (
                  <div className="bg-slate-950 py-1">
                    {item.subItems.map((sub, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => handleNavClick(sub)}
                        className="block w-full text-left px-8 py-3 text-sm text-gray-400 hover:text-white hover:bg-slate-800 border-l-4 border-transparent hover:border-emerald-500"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;