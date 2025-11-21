import React, { useState, useEffect } from 'react';
import { BookOpen, Users, GraduationCap, Building2, ArrowRight, Bell, FileText, ExternalLink, Calendar, MapPin, Clock, Camera, Construction, X } from 'lucide-react';

import Header from './components/Header';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NoticeBoard from './components/NoticeBoard';
import PrincipalMessage from './components/PrincipalMessage';
import Footer from './components/Footer';
import GeminiChat from './components/GeminiChat';
import ResultChecker from './components/ResultChecker';
import PlacementStats from './components/PlacementStats';
import LoginForm from './components/LoginForm';
import Department from './components/Department';
import Contact from './components/Contact';
import AllNotices from './components/AllNotices';
import StudentDashboard from './components/StudentDashboard';
import VirtualTour from './components/VirtualTour';
import { PageType, User } from './types';

// Simple components for the landing page grid
const StatCard = ({ icon: Icon, count, label }: { icon: any, count: string, label: string }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border-b-4 border-emerald-500 flex items-center space-x-5 group">
    <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-full text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
      <Icon className="w-7 h-7" />
    </div>
    <div>
      <div className="text-3xl font-bold text-slate-800 dark:text-white">{count}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mt-1">{label}</div>
    </div>
  </div>
);

const DeptCard = ({ title, icon, onClick }: { title: string, icon: string, onClick: () => void }) => (
  <div onClick={onClick} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-100 dark:border-slate-700 group relative overflow-hidden">
    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 dark:bg-emerald-900/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150"></div>
    <div className="relative z-10">
        <div className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center mb-4 text-3xl group-hover:bg-emerald-600 group-hover:text-white transition-colors shadow-sm">
          {icon}
        </div>
        <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{title}</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
            Comprehensive curriculum designed for modern industry needs.
        </p>
        <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center group-hover:translate-x-1 transition-transform">
          Learn More <ArrowRight className="w-3 h-3 ml-1" />
        </span>
    </div>
  </div>
);

const EventCard = ({ date, month, title, time }: { date: string, month: string, title: string, time: string }) => (
    <div className="flex bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition">
        <div className="w-20 bg-emerald-600 text-white flex flex-col items-center justify-center p-2 text-center">
            <span className="text-xl font-bold block">{date}</span>
            <span className="text-xs font-medium uppercase">{month}</span>
        </div>
        <div className="p-4 flex-1">
            <h4 className="font-bold text-slate-800 dark:text-white text-sm mb-1 line-clamp-1">{title}</h4>
            <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 gap-3">
                <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {time}</span>
                <span 
                  className="text-emerald-600 cursor-pointer hover:underline font-medium"
                  onClick={() => window.dispatchEvent(new CustomEvent('showWip'))}
                >
                  Register
                </span>
            </div>
        </div>
    </div>
);

const ConstructionModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-sm w-full p-6 relative transform transition-all scale-100">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mb-4">
            <Construction className="w-8 h-8 text-amber-500" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Under Maintenance</h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            Currently it is on working mode. This feature will be enabled soon.
          </p>
          <button 
            onClick={onClose}
            className="mt-6 w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition shadow-md"
          >
            Okay, Got it
          </button>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [activePage, setActivePage] = useState<PageType>('home');
  const [activeParam, setActiveParam] = useState<string | undefined>(undefined);
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showConstruction, setShowConstruction] = useState(false);
  const [targetSection, setTargetSection] = useState<string | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Listen for custom showWip events from deeply nested components
  useEffect(() => {
      const handleShowWipEvent = () => setShowConstruction(true);
      window.addEventListener('showWip', handleShowWipEvent);
      return () => window.removeEventListener('showWip', handleShowWipEvent);
  }, []);

  useEffect(() => {
    const titles: Record<string, string> = {
      home: 'Home | Government Engineering College, Sheikhpura',
      department: `${activeParam ? activeParam.charAt(0).toUpperCase() + activeParam.slice(1) : 'Departments'} | GEC Sheikhpura`,
      results: 'Check Results | GEC Sheikhpura',
      login: 'Student Login | GEC Sheikhpura',
      placement: 'Placement Statistics | GEC Sheikhpura',
      contact: 'Contact Us | GEC Sheikhpura',
      notices: 'Notices & Circulars | GEC Sheikhpura',
      dashboard: 'Student Dashboard | GEC Sheikhpura',
      'virtual-tour': 'Campus Tour | GEC Sheikhpura'
    };
    document.title = titles[activePage] || 'Government Engineering College, Sheikhpura';
  }, [activePage, activeParam]);

  const handleNavigate = (page: string, param?: string, section?: string) => {
    setActivePage(page as PageType);
    setActiveParam(param);
    
    if (section) {
      setTargetSection(section);
    } else {
      setTargetSection(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  useEffect(() => {
    if (targetSection && activePage === 'home') {
      setTimeout(() => {
        const element = document.getElementById(targetSection);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      setTargetSection(null);
    }
  }, [activePage, targetSection]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    handleNavigate('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    handleNavigate('home');
  };

  const handleShowWip = () => {
    setShowConstruction(true);
  };

  const handleSearch = (query: string) => {
    console.log("Searching for:", query);
    const lowerQ = query.toLowerCase();
    if (lowerQ.includes('result')) handleNavigate('results');
    else if (lowerQ.includes('login')) handleNavigate('login');
    else if (lowerQ.includes('cse')) handleNavigate('department', 'cse');
    else if (lowerQ.includes('civil')) handleNavigate('department', 'civil');
    else if (lowerQ.includes('mech')) handleNavigate('department', 'mechanical');
    else if (lowerQ.includes('place')) handleNavigate('placement');
    else if (lowerQ.includes('notice')) handleNavigate('notices');
    else if (lowerQ.includes('contact')) handleNavigate('contact');
    else if (lowerQ.includes('tour')) handleNavigate('virtual-tour');
    else handleShowWip();
  };

  const renderContent = () => {
    switch (activePage) {
      case 'department':
        return (
          <div className="container mx-auto px-4 py-10">
            <Department id={activeParam || 'civil'} />
          </div>
        );
      case 'results':
        return <ResultChecker />;
      case 'placement':
        return <PlacementStats />;
      case 'login':
        return <LoginForm onLogin={handleLogin} />;
      case 'contact':
        return <Contact />;
      case 'notices':
        return <AllNotices />;
      case 'dashboard':
        return user ? <StudentDashboard /> : <LoginForm onLogin={handleLogin} />;
      case 'virtual-tour':
        return <VirtualTour />;
      case 'home':
      default:
        return (
          <>
            <Hero />
            
            {/* News Marquee */}
            <div className="bg-slate-900 text-white py-2 overflow-hidden relative border-b border-emerald-500">
              <div className="container mx-auto px-4 flex items-center text-sm">
                  <span className="bg-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded mr-3 shrink-0 uppercase tracking-wider animate-pulse">Latest</span>
                  <div className="whitespace-nowrap overflow-hidden w-full">
                    <div className="inline-block animate-[marquee_25s_linear_infinite]">
                      <span className="mx-6">Admission Open: B.Tech Session 2025-26 via BCECE Board</span>
                      <span className="mx-6 text-emerald-300">✦</span>
                      <span className="mx-6">Smart India Hackathon Registration closes on 20th May</span>
                      <span className="mx-6 text-emerald-300">✦</span>
                      <span className="mx-6">Mid-Semester Exams starting from 1st June</span>
                      <span className="mx-6 text-emerald-300">✦</span>
                      <span className="mx-6">Campus Drive: Infosys & Wipro visiting next month</span>
                    </div>
                  </div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
              <div className="container mx-auto px-4 py-12">
                
                {/* Important SEO / Notice Block */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border-l-4 border-emerald-500 shadow-sm mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                   <div className="flex-1">
                       <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-1 flex items-center">
                          <Bell className="w-5 h-5 mr-2 text-emerald-500" /> 
                          Admission Notice - Session 2025-2026
                       </h2>
                       <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                          Candidates selected by <strong className="text-slate-900 dark:text-white">BCECE Board Patna</strong> for admission in B.Tech Course are hereby directed to report with original documents.
                       </p>
                   </div>
                   <button onClick={handleShowWip} className="whitespace-nowrap px-5 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-sm font-semibold transition border border-emerald-200">
                     Download PDF
                   </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* LEFT COLUMN: Main Content (8 cols) */}
                  <div className="lg:col-span-8 space-y-12">
                    
                    {/* Intro / About */}
                    <section id="about-section" className="scroll-mt-24">
                        <div className="flex items-center mb-6">
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">About GEC Sheikhpura</h2>
                            <div className="h-1 flex-1 bg-slate-200 dark:bg-slate-700 ml-4 rounded-full"></div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-700">
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 text-lg">
                                Government Engineering College, Sheikhpura is a premier technical institute founded to cultivate the next generation of engineering leaders. 
                                We provide a dynamic learning environment that combines academic rigor with practical application.
                            </p>
                            
                            {/* Photo Gallery Grid - Updated Images */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 h-48 md:h-64 mb-6">
                                <div className="col-span-2 row-span-2 rounded-lg overflow-hidden relative group">
                                    <img src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Main Building" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition"></div>
                                </div>
                                <div className="rounded-lg overflow-hidden relative group">
                                    <img src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Library" />
                                </div>
                                <div className="rounded-lg overflow-hidden relative group">
                                    <img src="https://images.unsplash.com/photo-1581093458891-2f6cd95eb874?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Labs" />
                                </div>
                                <div className="col-span-2 rounded-lg overflow-hidden relative group">
                                    <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Students" />
                                </div>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                                <div className="flex flex-wrap gap-2">
                                    {['AICTE Approved', 'Affiliated to BEU', 'BPSC Recruited Faculty', 'Green Campus'].map((tag, i) => (
                                        <span key={i} className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-100 dark:border-emerald-800">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <button onClick={() => handleNavigate('virtual-tour')} className="inline-flex items-center justify-center px-4 py-2 bg-slate-900 hover:bg-black text-white text-sm font-bold rounded-lg transition shadow-lg">
                                    <Camera className="w-4 h-4 mr-2" /> Virtual Campus Tour
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Departments */}
                    <section id="departments-section" className="scroll-mt-24">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Our Departments</h2>
                            <a href="#" onClick={(e) => { e.preventDefault(); handleShowWip(); }} className="text-sm text-emerald-600 font-semibold hover:underline">View All</a>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <DeptCard title="Computer Science" icon="💻" onClick={() => handleNavigate('department', 'cse')} />
                            <DeptCard title="Civil Engineering" icon="🏗️" onClick={() => handleNavigate('department', 'civil')} />
                            <DeptCard title="Mechanical Engg." icon="⚙️" onClick={() => handleNavigate('department', 'mechanical')} />
                            <DeptCard title="Electronics & Comm." icon="📡" onClick={() => handleNavigate('department', 'electronics')} />
                        </div>
                    </section>
                    
                    {/* Result Section Banner */}
                    <div className="bg-gradient-to-r from-emerald-800 to-slate-900 rounded-2xl p-8 shadow-xl text-white flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="relative z-10 mb-6 md:mb-0">
                            <h2 className="text-2xl font-bold mb-2">Student Examination Portal</h2>
                            <p className="text-emerald-100 text-sm max-w-md">Access your semester results, download marksheets, and view university notices directly.</p>
                        </div>
                        <button onClick={() => handleNavigate('results')} className="relative z-10 px-6 py-3 bg-white text-emerald-800 font-bold rounded-lg shadow hover:bg-emerald-50 transition flex items-center">
                            <FileText className="w-4 h-4 mr-2" /> Check Results
                        </button>
                    </div>

                  </div>
                  
                  {/* RIGHT COLUMN: Sidebar (4 cols) */}
                  <div className="lg:col-span-4 space-y-8">
                    
                    {/* Principal Message */}
                    <div className="h-auto">
                        <PrincipalMessage />
                    </div>

                    {/* Notice Board */}
                    <div className="h-[500px]">
                        <NoticeBoard />
                    </div>

                    {/* Upcoming Events */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-1 border border-slate-200 dark:border-slate-700">
                        <div className="p-4 pb-2">
                             <h3 className="font-bold text-slate-700 dark:text-slate-200 flex items-center">
                                 <Calendar className="w-4 h-4 mr-2 text-emerald-500" /> Upcoming Events
                             </h3>
                        </div>
                        <div className="space-y-2 p-2">
                            <EventCard date="15" month="MAY" title="Annual Tech Fest 'Kriti'" time="10:00 AM" />
                            <EventCard date="22" month="MAY" title="Seminar on AI in Engineering" time="02:00 PM" />
                            <EventCard date="05" month="JUN" title="World Environment Day" time="09:00 AM" />
                        </div>
                        <button onClick={() => handleNavigate('notices')} className="w-full py-2 text-xs text-center text-slate-500 font-medium hover:text-emerald-600">View Full Calendar</button>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 py-12">
               <div className="container mx-auto px-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <StatCard icon={BookOpen} count="05" label="B.Tech Programs" />
                      <StatCard icon={Users} count="55+" label="Expert Faculty" />
                      <StatCard icon={GraduationCap} count="1200" label="Students" />
                      <StatCard icon={Building2} count="100%" label="Placement Support" />
                  </div>
               </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      <Header 
        darkMode={darkMode} 
        toggleDarkMode={() => setDarkMode(!darkMode)} 
        onSearch={handleSearch}
        onNavigate={(page) => handleNavigate(page)}
        user={user}
        onLogout={handleLogout}
      />
      <Navbar 
        onNavigate={(page, param, section) => handleNavigate(page as string, param, section)} 
        isLoggedIn={!!user} 
        onShowWip={handleShowWip}
      />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer onShowWip={handleShowWip} />
      <GeminiChat />
      <ConstructionModal isOpen={showConstruction} onClose={() => setShowConstruction(false)} />
    </div>
  );
}

export default App;