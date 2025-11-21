import React from 'react';
import { TrendingUp, Users, Building, Award } from 'lucide-react';

const PlacementStats: React.FC = () => {
  // Mock Data for chart
  const yearStats = [
    { year: '2021', percentage: 65, packages: '3.5 LPA' },
    { year: '2022', percentage: 78, packages: '4.2 LPA' },
    { year: '2023', percentage: 85, packages: '5.0 LPA' },
    { year: '2024', percentage: 92, packages: '6.5 LPA' },
  ];

  const topRecruiters = ['TCS', 'Wipro', 'HCL', 'Infosys', 'Prism Cement', 'Tech Mahindra'];

  return (
    <div className="container mx-auto px-4 py-10">
       <div className="text-center mb-12">
         <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Placement Statistics</h2>
         <div className="w-16 h-1 bg-emerald-500 mx-auto mt-3 rounded-full"></div>
         <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-3">
           GEC Sheikhpura has consistently improved its placement record, with students getting placed in top MNCs and core companies.
         </p>
       </div>

       {/* Key Metrics */}
       <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border-l-4 border-emerald-500">
             <div className="flex items-center justify-between mb-2">
               <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Highest Package</h3>
               <TrendingUp className="text-emerald-500 w-5 h-5" />
             </div>
             <p className="text-3xl font-bold text-slate-800 dark:text-white">12 LPA</p>
             <p className="text-xs text-emerald-600 mt-1 font-medium">+20% from last year</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
             <div className="flex items-center justify-between mb-2">
               <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Avg Package</h3>
               <Award className="text-blue-500 w-5 h-5" />
             </div>
             <p className="text-3xl font-bold text-slate-800 dark:text-white">4.5 LPA</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border-l-4 border-purple-500">
             <div className="flex items-center justify-between mb-2">
               <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Total Placed</h3>
               <Users className="text-purple-500 w-5 h-5" />
             </div>
             <p className="text-3xl font-bold text-slate-800 dark:text-white">150+</p>
             <p className="text-xs text-slate-500 mt-1">Session 2023-24</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border-l-4 border-orange-500">
             <div className="flex items-center justify-between mb-2">
               <h3 className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Recruiters</h3>
               <Building className="text-orange-500 w-5 h-5" />
             </div>
             <p className="text-3xl font-bold text-slate-800 dark:text-white">25+</p>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Visual Chart */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-md border border-slate-100 dark:border-slate-700">
             <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-8">Placement Trends (Year wise)</h3>
             <div className="flex items-end space-x-6 h-64 justify-center">
                {yearStats.map((stat) => (
                  <div key={stat.year} className="flex flex-col items-center group w-16 sm:w-20">
                    <div className="relative w-full bg-slate-100 dark:bg-slate-700 rounded-t-lg h-full overflow-hidden flex flex-col justify-end">
                       <div 
                         className="w-full bg-emerald-500 group-hover:bg-emerald-600 transition-all duration-500 relative"
                         style={{ height: `${stat.percentage}%` }}
                       >
                         <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 shadow-lg">
                           {stat.percentage}%
                         </span>
                       </div>
                    </div>
                    <p className="mt-3 font-bold text-slate-700 dark:text-slate-300">{stat.year}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{stat.packages}</p>
                  </div>
                ))}
             </div>
          </div>

          {/* Top Recruiters */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-md border border-slate-100 dark:border-slate-700">
             <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-6">Our Recruitment Partners</h3>
             <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {topRecruiters.map((company) => (
                  <div key={company} className="flex items-center justify-center h-16 border border-slate-200 dark:border-slate-700 rounded-lg hover:shadow-md hover:border-emerald-300 transition bg-slate-50 dark:bg-slate-700/30">
                     <span className="font-semibold text-slate-600 dark:text-slate-300 text-sm">{company}</span>
                  </div>
                ))}
                <div className="flex items-center justify-center h-16 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-100 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-300 text-sm font-bold cursor-pointer hover:bg-emerald-100 transition">
                   + Many More
                </div>
             </div>
             
             <div className="mt-8 p-5 bg-emerald-50 dark:bg-emerald-900/10 rounded-lg border border-emerald-100 dark:border-emerald-800">
                <h4 className="font-bold text-emerald-800 dark:text-emerald-300 mb-2 text-sm">Placement Cell Contact</h4>
                <p className="text-sm text-slate-700 dark:text-slate-400">
                  For recruitment drives and internships, please contact:<br/>
                  <strong>Prof. In-Charge, T&P Cell</strong><br/>
                  <span className="text-emerald-600">tpo@gecsheikhpura.org.in</span>
                </p>
             </div>
          </div>
       </div>
    </div>
  );
};

export default PlacementStats;