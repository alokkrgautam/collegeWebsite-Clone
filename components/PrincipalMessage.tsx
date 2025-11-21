import React from 'react';

const PrincipalMessage: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 h-full">
      <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 border-l-4 border-emerald-500 pl-3 flex items-center">
        Principal's Message
      </h2>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3 flex flex-col items-center text-center">
          <div className="w-32 h-32 md:w-40 md:h-40 overflow-hidden rounded-full shadow-lg mb-4 border-4 border-slate-100 dark:border-slate-700">
             <img 
               src="https://picsum.photos/seed/principal/300/300" 
               alt="Principal" 
               className="w-full h-full object-cover"
             />
          </div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">Prof. (Dr.) Ram Kumar Singh</h4>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wide mt-1">Principal, GEC Sheikhpura</p>
        </div>
        
        <div className="md:w-2/3">
          <div className="prose text-slate-600 dark:text-slate-300 text-sm leading-relaxed text-justify">
            <p className="mb-4 relative">
              <span className="text-5xl absolute -top-4 -left-2 text-emerald-200 dark:text-emerald-900 z-0 font-serif">"</span>
              <span className="relative z-10">It gives me immense pleasure to welcome you to Government Engineering College, Sheikhpura. 
              Established under the aegis of the Department of Science and Technology, Government of Bihar, 
              our institution is dedicated to nurturing the next generation of engineers and innovators.</span>
            </p>
            <p className="mb-4">
              At GEC Sheikhpura, we believe in holistic education that goes beyond textbooks. Our state-of-the-art laboratories, 
              dedicated faculty, and vibrant campus life provide the perfect environment for students to explore their potential. 
              We are committed to academic excellence and social responsibility.
            </p>
            <p>
              I invite you to explore our website and learn more about the opportunities that await you here. 
              Let us work together to build a technologically advanced and prosperous nation.
            </p>
            <div className="mt-6 text-right">
               <button className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline text-xs uppercase tracking-wider">Read Full Message &rarr;</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrincipalMessage;