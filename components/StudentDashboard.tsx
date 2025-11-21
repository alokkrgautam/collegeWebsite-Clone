import React, { useState } from 'react';
import { MOCK_USER, MOCK_ATTENDANCE, MOCK_TIMETABLE, MOCK_ASSIGNMENTS } from '../data';
import { 
  BookOpen, Clock, Calendar, AlertCircle, CheckCircle, 
  BarChart2, MapPin, Video, Download, Bell, GraduationCap,
  TrendingUp, Activity
} from 'lucide-react';

const StudentDashboard: React.FC = () => {
  const [activeDay, setActiveDay] = useState('Monday');
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Helper to get urgency color for assignments
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Submitted': return 'bg-green-100 text-green-800 border-green-200';
      case 'Overdue': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const handleDownload = () => {
    window.dispatchEvent(new CustomEvent('showWip'));
  };

  return (
    <div className="container mx-auto px-4 py-8 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-slate-900 rounded-2xl p-6 md:p-10 text-white shadow-xl mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
           <GraduationCap size={200} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full border-4 border-white/30 overflow-hidden shadow-lg">
             <img src={MOCK_USER.avatar} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="text-center md:text-left">
             <h1 className="text-3xl font-bold mb-1">Welcome back, {MOCK_USER.name} 👋</h1>
             <p className="text-emerald-200 text-lg">{MOCK_USER.department} • {MOCK_USER.semester}</p>
             <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-3">
               <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium border border-white/20 flex items-center">
                 <Clock className="w-3 h-3 mr-1" /> Last login: Just now
               </span>
               <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium border border-white/20 flex items-center">
                 <Activity className="w-3 h-3 mr-1" /> Status: Active
               </span>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
           
           {/* Quick Stats Row */}
           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center space-x-4">
                 <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-300">
                    <BarChart2 className="w-6 h-6" />
                 </div>
                 <div>
                    <p className="text-xs text-slate-500 uppercase font-bold">CGPA</p>
                    <p className="text-2xl font-bold text-slate-800 dark:text-white">8.52</p>
                 </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center space-x-4">
                 <div className="p-3 rounded-full bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-300">
                    <CheckCircle className="w-6 h-6" />
                 </div>
                 <div>
                    <p className="text-xs text-slate-500 uppercase font-bold">Attendance</p>
                    <p className="text-2xl font-bold text-slate-800 dark:text-white">85%</p>
                 </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center space-x-4">
                 <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300">
                    <BookOpen className="w-6 h-6" />
                 </div>
                 <div>
                    <p className="text-xs text-slate-500 uppercase font-bold">Backlogs</p>
                    <p className="text-2xl font-bold text-slate-800 dark:text-white">0</p>
                 </div>
              </div>
           </div>

           {/* Timetable Widget */}
           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                 <h3 className="font-bold text-lg flex items-center text-slate-800 dark:text-white">
                    <Calendar className="w-5 h-5 mr-2 text-emerald-500" /> Weekly Timetable
                 </h3>
                 <span className="text-xs bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 px-2 py-1 rounded font-bold">Spring 2025</span>
              </div>
              
              {/* Tabs */}
              <div className="flex border-b border-slate-200 dark:border-slate-700 overflow-x-auto">
                {days.map(day => (
                  <button
                    key={day}
                    onClick={() => setActiveDay(day)}
                    className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors ${activeDay === day ? 'border-b-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-slate-50 dark:bg-slate-700/50' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              {/* Schedule List */}
              <div className="p-4">
                 {MOCK_TIMETABLE[activeDay] ? (
                    <div className="space-y-3">
                      {MOCK_TIMETABLE[activeDay].map((slot, index) => (
                        <div key={index} className="flex flex-col md:flex-row items-start md:items-center bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg border border-slate-100 dark:border-slate-600 hover:shadow-md transition group">
                           <div className="md:w-32 flex-shrink-0 mb-2 md:mb-0">
                              <p className="font-bold text-slate-700 dark:text-white">{slot.time}</p>
                              <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">{slot.type}</p>
                           </div>
                           <div className="flex-1">
                              <h4 className="font-bold text-emerald-700 dark:text-emerald-400 text-lg">{slot.subject}</h4>
                              <div className="flex items-center text-sm text-slate-600 dark:text-slate-300 mt-1 gap-4">
                                 <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> {slot.room}</span>
                                 <span className="flex items-center"><GraduationCap className="w-3 h-3 mr-1" /> {slot.faculty}</span>
                              </div>
                           </div>
                           <div className="mt-2 md:mt-0">
                              <span className="inline-block px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded text-xs font-mono text-slate-500">
                                {slot.code}
                              </span>
                           </div>
                        </div>
                      ))}
                    </div>
                 ) : (
                    <div className="py-10 text-center text-slate-500">No classes scheduled for this day.</div>
                 )}
              </div>
           </div>

           {/* Assignments Tracker */}
           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                 <h3 className="font-bold text-lg flex items-center text-slate-800 dark:text-white">
                    <AlertCircle className="w-5 h-5 mr-2 text-amber-500" /> Pending Deadlines
                 </h3>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-700">
                {MOCK_ASSIGNMENTS.map((assign) => (
                  <div key={assign.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/30 transition">
                     <div>
                        <h4 className="font-bold text-slate-800 dark:text-white">{assign.title}</h4>
                        <p className="text-sm text-slate-500">{assign.subject}</p>
                     </div>
                     <div className="text-right">
                        <span className={`inline-block px-2 py-1 rounded text-[10px] font-bold border uppercase tracking-wide mb-1 ${getStatusColor(assign.status)}`}>
                          {assign.status}
                        </span>
                        <p className="text-xs text-slate-400 font-medium">Due: {assign.dueDate}</p>
                     </div>
                  </div>
                ))}
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-b-xl text-center">
                 <button onClick={handleDownload} className="text-xs text-emerald-600 font-bold uppercase tracking-wide hover:underline">View All Assignments</button>
              </div>
           </div>

        </div>

        {/* RIGHT COLUMN (1/3 width) */}
        <div className="space-y-8">
           
           {/* Attendance Visualizer */}
           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-white">Attendance Stats</h3>
              <div className="space-y-4">
                 {MOCK_ATTENDANCE.map((record, idx) => (
                   <div key={idx}>
                      <div className="flex justify-between text-xs mb-1">
                         <span className="font-medium text-slate-700 dark:text-slate-300">{record.subject}</span>
                         <span className={`font-bold ${record.percentage < 75 ? 'text-red-500' : 'text-emerald-600'}`}>
                           {record.percentage}%
                         </span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                         <div 
                           className={`h-2 rounded-full transition-all duration-1000 ${record.percentage < 75 ? 'bg-red-500' : 'bg-emerald-500'}`}
                           style={{ width: `${record.percentage}%` }}
                         ></div>
                      </div>
                      {record.percentage < 75 && (
                        <p className="text-[10px] text-red-500 mt-0.5 flex items-center">
                          <AlertCircle className="w-3 h-3 mr-1" /> Low attendance warning
                        </p>
                      )}
                   </div>
                 ))}
              </div>
           </div>

           {/* Student Wall / Notices Feed */}
           <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white">Student Wall</h3>
                <Bell className="w-4 h-4 text-slate-400" />
              </div>
              <div className="space-y-4">
                 <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
                    <div className="flex items-center mb-2">
                       <div className="w-6 h-6 rounded-full bg-blue-200 flex items-center justify-center text-[10px] font-bold mr-2">IT</div>
                       <span className="text-xs font-bold text-blue-800 dark:text-blue-300">IT Club</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug">
                       Hackathon registration ends tomorrow! Don't forget to submit your team details.
                    </p>
                 </div>
                 <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-100 dark:border-purple-800">
                    <div className="flex items-center mb-2">
                       <div className="w-6 h-6 rounded-full bg-purple-200 flex items-center justify-center text-[10px] font-bold mr-2">TP</div>
                       <span className="text-xs font-bold text-purple-800 dark:text-purple-300">T&P Cell</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug">
                       Congrats to Rahul & Team for winning the Smart India Hackathon regional round! 🏆
                    </p>
                 </div>
              </div>
           </div>

           {/* Download Zone */}
           <div className="bg-emerald-50 dark:bg-slate-800 rounded-xl border border-emerald-100 dark:border-emerald-900/30 p-6">
              <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-white">Downloads</h3>
              <div className="space-y-2">
                 <button onClick={handleDownload} className="w-full flex items-center justify-between p-3 bg-white dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600 hover:shadow-md transition group">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Exam Admit Card</span>
                    <Download className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                 </button>
                 <button onClick={handleDownload} className="w-full flex items-center justify-between p-3 bg-white dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600 hover:shadow-md transition group">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Bonafide Certificate</span>
                    <Download className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                 </button>
                 <button onClick={handleDownload} className="w-full flex items-center justify-between p-3 bg-white dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600 hover:shadow-md transition group">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Fee Receipt (Sem 4)</span>
                    <Download className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                 </button>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;