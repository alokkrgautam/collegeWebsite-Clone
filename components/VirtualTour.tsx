import React, { useState } from 'react';
import { X, MapPin, Info, Camera } from 'lucide-react';

const LOCATIONS = [
  {
    id: 1,
    title: "Main Administrative Building",
    description: "The heart of GEC Sheikhpura, housing the Principal's office, administrative cells, and central seminar halls.",
    img: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    title: "Central Library",
    description: "A peaceful haven for knowledge seekers, stocked with thousands of technical books, journals, and digital resources.",
    img: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    title: "Computer Centre",
    description: "High-performance computing labs available 24/7 for student projects and research work.",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 4,
    title: "Mechanical Workshop",
    description: "State-of-the-art machinery including CNCs, lathes, and welding stations for hands-on engineering practice.",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 5,
    title: "Student Hostel Blocks",
    description: "Separate, secure, and comfortable accommodation for boys and girls with mess and recreation facilities.",
    img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 6,
    title: "Sports Ground",
    description: "Expansive grounds for cricket, football, and volleyball, promoting physical fitness alongside academics.",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  }
];

const VirtualTour: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<number | null>(null);

  const activeLoc = selectedLocation !== null ? LOCATIONS.find(l => l.id === selectedLocation) : null;

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="bg-slate-950 p-8 text-center border-b border-slate-800">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 flex items-center justify-center">
           <Camera className="mr-3 text-emerald-500" /> Virtual Campus Tour
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Explore the state-of-the-art infrastructure of Government Engineering College, Sheikhpura from the comfort of your home.
        </p>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-4 py-12">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <div 
                key={loc.id}
                onClick={() => setSelectedLocation(loc.id)}
                className="group relative rounded-xl overflow-hidden cursor-pointer shadow-lg border border-slate-700 aspect-video"
              >
                <img 
                  src={loc.img} 
                  alt={loc.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                   <h3 className="text-xl font-bold text-white mb-1 flex items-center">
                     <MapPin className="w-4 h-4 mr-2 text-emerald-500" /> {loc.title}
                   </h3>
                   <p className="text-sm text-slate-300 line-clamp-2 group-hover:line-clamp-none transition-all">
                     {loc.description}
                   </p>
                   <div className="mt-3 flex items-center text-xs font-bold text-emerald-400 uppercase tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
                      View Details <Info className="w-3 h-3 ml-1" />
                   </div>
                </div>
              </div>
            ))}
         </div>
      </div>

      {/* Modal Overlay */}
      {activeLoc && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
           <button 
             onClick={() => setSelectedLocation(null)}
             className="absolute top-6 right-6 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/10 transition"
           >
             <X size={32} />
           </button>

           <div className="max-w-5xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 flex flex-col md:flex-row">
              <div className="md:w-2/3 h-64 md:h-[500px] relative bg-black">
                 <img src={activeLoc.img} alt={activeLoc.title} className="w-full h-full object-contain" />
              </div>
              <div className="md:w-1/3 p-8 flex flex-col justify-center">
                 <div className="mb-6">
                   <span className="inline-block px-3 py-1 bg-emerald-900/30 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider border border-emerald-900/50 mb-3">
                     Campus Landmark
                   </span>
                   <h2 className="text-3xl font-bold text-white mb-4">{activeLoc.title}</h2>
                   <p className="text-slate-300 leading-relaxed text-lg">
                     {activeLoc.description}
                   </p>
                 </div>
                 
                 <div className="space-y-3">
                    <div className="flex items-center text-sm text-slate-400 bg-slate-800 p-3 rounded-lg">
                       <MapPin className="w-4 h-4 mr-3 text-emerald-500" />
                       Located in the North Wing
                    </div>
                    <div className="flex items-center text-sm text-slate-400 bg-slate-800 p-3 rounded-lg">
                       <Camera className="w-4 h-4 mr-3 text-emerald-500" />
                       360° View Coming Soon
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default VirtualTour;
