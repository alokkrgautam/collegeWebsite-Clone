import React from 'react';
import { DEPARTMENTS } from '../data';
import { Users, Microscope, BookOpen, ChevronRight, Mail, Rocket, Tag, AlertCircle } from 'lucide-react';

interface DepartmentProps {
  id: string;
}

const Department: React.FC<DepartmentProps> = ({ id }) => {
  const dept = DEPARTMENTS[id];

  const handleWip = (e: React.MouseEvent) => {
      e.preventDefault();
      const event = new CustomEvent('showWip');
      window.dispatchEvent(event);
  };

  if (!dept) return <div className="text-center py-20">Department not found</div>;

  return (
    <div className="animate-fadeIn">
      {/* Dept Hero */}
      <div className="relative h-64 md:h-80 rounded-xl overflow-hidden mb-8 shadow-lg">
        <img src={dept.image} alt={dept.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex items-end p-8">
           <div>
             <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-2 inline-block">
               Department
             </span>
             <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">{dept.name}</h1>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
           {/* About */}
           <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-600 pb-2">About the Department</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                {dept.description}
              </p>
           </div>

           {/* Laboratories */}
           <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-center mb-6">
                 <Microscope className="w-6 h-6 text-emerald-500 mr-2" />
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Laboratories & Facilities</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {dept.labs.map((lab, idx) => (
                  <div key={idx} className="flex items-center p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border-l-4 border-emerald-600 hover:shadow-md transition">
                    <ChevronRight className="w-4 h-4 text-emerald-500 mr-2" />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{lab}</span>
                  </div>
                ))}
              </div>
           </div>

           {/* Faculty List */}
           <div>
              <div className="flex items-center mb-6">
                 <Users className="w-6 h-6 text-emerald-500 mr-2" />
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Faculty Members</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dept.faculty.map((fac) => (
                  <div key={fac.id} className="flex items-start bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
                     <img src={fac.image} alt={fac.name} className="w-16 h-16 rounded-full object-cover border-2 border-emerald-100 dark:border-slate-600 mr-4" />
                     <div>
                        <h4 className="font-bold text-slate-900 dark:text-white">{fac.name}</h4>
                        <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">{fac.designation}</p>
                        <a href={`mailto:${fac.email}`} className="text-xs text-slate-500 dark:text-slate-400 flex items-center mt-2 hover:text-emerald-600">
                          <Mail className="w-3 h-3 mr-1" /> {fac.email}
                        </a>
                     </div>
                  </div>
                ))}
              </div>
           </div>

           {/* Student Projects Showcase */}
           {dept.projects && dept.projects.length > 0 && (
               <div className="pt-4">
                  <div className="flex items-center mb-6">
                     <Rocket className="w-6 h-6 text-emerald-500 mr-2" />
                     <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Student Projects</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {dept.projects.map((project) => {
                      // Logic to use Lorem Picsum if no image is provided
                      const projectImage = project.image || `https://picsum.photos/seed/${project.id}/600/400`;
                      
                      return (
                        <div key={project.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-md transition flex flex-col h-full">
                          <div className="h-40 overflow-hidden relative group">
                              <img src={projectImage} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition"></div>
                          </div>
                          
                          <div className="p-5 flex-1 flex flex-col">
                              <h4 className="font-bold text-lg text-slate-800 dark:text-white mb-2 leading-tight">{project.title}</h4>
                              <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-4 flex-1 line-clamp-3">{project.description}</p>
                              
                              <div className="mt-auto border-t border-slate-100 dark:border-slate-700 pt-3">
                                  <div className="flex items-center justify-between mb-2">
                                      <span className="text-[10px] uppercase font-bold text-slate-400">Project Team</span>
                                  </div>
                                  <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mb-3 flex flex-wrap gap-1">
                                      {project.students.map((s, i) => <span key={i} className="bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded">{s}</span>)}
                                  </p>
                                  {project.tags && (
                                      <div className="flex flex-wrap gap-1.5">
                                          {project.tags.map((tag, i) => (
                                              <span key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] rounded flex items-center">
                                                  <Tag className="w-3 h-3 mr-1 opacity-70" /> {tag}
                                              </span>
                                          ))}
                                      </div>
                                  )}
                              </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
               </div>
           )}

        </div>

        {/* Sidebar */}
        <div className="space-y-6">
           <div className="bg-slate-900 text-white p-6 rounded-xl shadow-lg border-t-4 border-emerald-500">
              <h4 className="font-bold text-lg mb-4 flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-emerald-400" /> Quick Links
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="border-b border-slate-800 pb-2"><a href="#" onClick={handleWip} className="hover:text-emerald-400 transition block flex justify-between items-center">Download Syllabus (2025) <AlertCircle className="w-3 h-3 opacity-50"/></a></li>
                <li className="border-b border-slate-800 pb-2"><a href="#" onClick={handleWip} className="hover:text-emerald-400 transition block flex justify-between items-center">Class Routine <AlertCircle className="w-3 h-3 opacity-50"/></a></li>
                <li className="border-b border-slate-800 pb-2"><a href="#" onClick={handleWip} className="hover:text-emerald-400 transition block flex justify-between items-center">Previous Year Questions <AlertCircle className="w-3 h-3 opacity-50"/></a></li>
                <li className="border-b border-slate-800 pb-2"><a href="#" onClick={handleWip} className="hover:text-emerald-400 transition block flex justify-between items-center">Departmental Notices <AlertCircle className="w-3 h-3 opacity-50"/></a></li>
              </ul>
           </div>

           <div className="bg-emerald-50 dark:bg-slate-800 p-6 rounded-xl border border-emerald-100 dark:border-slate-700">
              <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center">
                  <span className="w-1 h-4 bg-emerald-500 mr-2 rounded-full"></span>HOD's Message
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "We strive to provide the best technical education and mold our students into industry-ready professionals who can tackle global challenges."
              </p>
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-3 text-right">- {dept.hod}</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Department;