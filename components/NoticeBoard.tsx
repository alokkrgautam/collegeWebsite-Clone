import React from 'react';
import { Pin, ExternalLink, Download, Calendar } from 'lucide-react';
import { NOTICES } from '../data';

const NoticeBoard: React.FC = () => {
  // Use the first 7 notices for the dashboard widget
  const dashboardNotices = NOTICES.slice(0, 7);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 h-full overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-slate-900 p-4 flex justify-between items-center border-b-4 border-emerald-500">
        <h3 className="text-white font-bold text-lg flex items-center">
          <Pin className="w-5 h-5 mr-2 text-emerald-400 transform -rotate-45" /> 
          Notice Board
        </h3>
        <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded animate-pulse">LIVE</span>
      </div>

      {/* Scrolling Area */}
      <div className="flex-1 p-3 relative bg-slate-50 dark:bg-slate-900/50">
        <div className="h-[400px] overflow-y-auto notice-scroll pr-2 space-y-3">
           {dashboardNotices.map((notice) => (
             <div key={notice.id} className="bg-white dark:bg-slate-800 p-4 rounded-lg border-l-4 border-emerald-500 shadow-sm hover:shadow-md transition group cursor-pointer">
               <div className="flex justify-between items-start mb-1">
                 <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 flex items-center uppercase tracking-wide">
                   <Calendar className="w-3 h-3 mr-1" /> {notice.date}
                 </span>
                 {notice.isNew && (
                   <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-200">
                     NEW
                   </span>
                 )}
               </div>
               <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 leading-snug mb-2">
                 {notice.title}
               </h4>
               <div className="flex justify-end">
                 <button className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center hover:underline font-medium">
                   View Detail <ExternalLink className="w-3 h-3 ml-1" />
                 </button>
               </div>
             </div>
           ))}
           
           {/* More notices for scroll effect */}
           {dashboardNotices.map((notice) => (
             <div key={`dup-${notice.id}`} className="bg-white dark:bg-slate-800 p-4 rounded-lg border-l-4 border-slate-300 dark:border-slate-600 shadow-sm opacity-60 hover:opacity-100 transition group cursor-pointer">
                <div className="flex justify-between items-start mb-1">
                 <span className="text-[10px] font-bold text-slate-400 flex items-center uppercase">
                   <Calendar className="w-3 h-3 mr-1" /> {notice.date}
                 </span>
               </div>
               <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 leading-snug mb-2">
                 {notice.title}
               </h4>
             </div>
           ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-center">
        <button className="text-xs text-emerald-600 dark:text-emerald-400 font-bold hover:underline flex items-center justify-center w-full uppercase tracking-wide">
          <Download className="w-4 h-4 mr-2" /> Access Archives
        </button>
      </div>
    </div>
  );
};

export default NoticeBoard;