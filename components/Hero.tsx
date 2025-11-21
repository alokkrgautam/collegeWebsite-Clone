import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, LogIn } from 'lucide-react';

const slides = [
  {
    // Image resembling the yellow/beige college building in daylight
    url: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80', 
    title: 'Government Engineering College Sheikhpura',
    subtitle: 'Empowering Innovation, Integrity, and Excellence.'
  },
  {
    // Night view image with lighting to match the "given" night photo
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80', 
    title: 'Campus at Night',
    subtitle: 'A vibrant campus life that shines even after sunset.'
  },
  {
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    title: 'Shape Your Future Here',
    subtitle: 'Join a community dedicated to academic and professional success.'
  }
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="relative w-full h-[500px] md:h-[600px] group overflow-hidden bg-slate-900">
      <div
        style={{ backgroundImage: `url(${slides[currentIndex].url})` }}
        className="w-full h-full bg-center bg-cover duration-1000 ease-in-out transition-all transform hover:scale-105"
      >
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent flex items-center">
           <div className="container mx-auto px-6 md:px-12 pt-20">
              <div className="max-w-3xl animate-fadeIn">
                <span className="inline-block py-1 px-3 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
                  Est. 2016 • Approved by AICTE
                </span>
                <h1 className="text-white text-4xl md:text-6xl font-bold drop-shadow-xl leading-tight mb-4">
                  {slides[currentIndex].title}
                </h1>
                <p className="text-slate-200 text-lg md:text-2xl mb-8 drop-shadow-md font-light max-w-2xl border-l-4 border-emerald-500 pl-4">
                  {slides[currentIndex].subtitle}
                </p>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded shadow-lg hover:shadow-emerald-500/30 transition-all transform hover:-translate-y-1 flex items-center justify-center">
                    Explore Programs <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                  <button className="px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-bold rounded shadow-lg transition-all flex items-center justify-center group-hover:border-emerald-400">
                    Student Login <LogIn className="w-5 h-5 ml-2" />
                  </button>
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* Left Arrow */}
      <div className="hidden group-hover:flex absolute top-1/2 -translate-y-1/2 left-4 z-10 items-center justify-center w-12 h-12 rounded-full bg-black/20 hover:bg-emerald-600 text-white cursor-pointer backdrop-blur-sm transition-all">
        <ChevronLeft onClick={prevSlide} size={24} />
      </div>

      {/* Right Arrow */}
      <div className="hidden group-hover:flex absolute top-1/2 -translate-y-1/2 right-4 z-10 items-center justify-center w-12 h-12 rounded-full bg-black/20 hover:bg-emerald-600 text-white cursor-pointer backdrop-blur-sm transition-all">
        <ChevronRight onClick={nextSlide} size={24} />
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-10">
        {slides.map((_, slideIndex) => (
          <div
            key={slideIndex}
            onClick={() => setCurrentIndex(slideIndex)}
            className={`transition-all duration-300 cursor-pointer h-1.5 rounded-full ${
              currentIndex === slideIndex ? 'bg-emerald-500 w-12' : 'bg-white/40 w-4 hover:bg-white/80'
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Hero;