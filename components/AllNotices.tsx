import React, { useState } from 'react';
import { NOTICES } from '../data';
import { Calendar, Download, ExternalLink, Search, Filter } from 'lucide-react';

const AllNotices: React.FC = () => {
  const [filter, setFilter] = useState('');

  const filteredNotices = NOTICES.filter(n => 
    n.title.toLowerCase().includes(filter.toLowerCase()) || 
    n.date.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-slate-200 dark:border-slate-700 pb-6">
        <div>
           <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Notices & Circulars</h2>
           <p className="text-slate-600 dark:text-slate-400 mt-2">Stay updated with the latest announcements from GEC Sheikhpura.</p>
        </div>
        <div className="w-full md:w-auto mt-4 md:mt-0">
           <div className="relative">
              <input 
                type="text" 
                placeholder="Search notices..." 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-800 dark:text-white"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
           </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
         <div className="grid grid-cols-12 bg-slate-50 dark:bg-slate-900/50 p-4 border-b border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            <div className="col-span-2 md:col-span-2">Date</div>
            <div className="col-span-8 md:col-span-8">Title / Subject</div>
            <div className="col-span-2 md:col-span-2 text-center">Action</div>
         </div>
         
         <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {filteredNotices.length > 0 ? (
                filteredNotices.map((notice) => (
                  <div key={notice.id} className="grid grid-cols-12 p-4 items-center hover:bg-slate-50 dark:hover:bg-slate-700/30 transition group">
                      <div className="col-span-2 md:col-span-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex flex-col md:flex-row md:items-center">
                        <Calendar className="w-3 h-3 mr-1.5 hidden md:inline" />
                        {notice.date}
                      </div>
                      <div className="col-span-8 md:col-span-8 text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                         {notice.title}
                         {notice.isNew && (
                           <span className="ml-2 inline-block bg-red-100 text-red-600 text-[10px] px-2 py-0.5 rounded-full border border-red-200 font-bold animate-pulse">NEW</span>
                         )}
                      </div>
                      <div className="col-span-2 md:col-span-2 flex justify-center">
                        <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-full transition" title="Download">
                           <Download className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full transition" title="View">
                           <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                  </div>
                ))
            ) : (
                <div className="p-8 text-center text-slate-500 dark:text-slate-400">
                   <Filter className="w-8 h-8 mx-auto mb-2 opacity-30" />
                   No notices found matching "{filter}"
                </div>
            )}
         </div>
      </div>
      
      <div className="mt-8 flex justify-center">
         <button className="px-6 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded hover:bg-slate-300 dark:hover:bg-slate-600 font-medium text-sm">Load Older Notices</button>
      </div>
    </div>
  );
};

export default AllNotices;