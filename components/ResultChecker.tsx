import React, { useState } from 'react';
import { Search, FileText, AlertCircle, CheckCircle, Download, Globe, ExternalLink, BookOpen } from 'lucide-react';
import { MOCK_RESULTS } from '../data';
import { StudentResult } from '../types';

const ResultChecker: React.FC = () => {
  const [rollNo, setRollNo] = useState('');
  const [result, setResult] = useState<StudentResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCheckResult = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    const found = MOCK_RESULTS[rollNo];
    if (found) {
      setResult(found);
      setLoading(false);
    } else {
      setError('Result not found in local database. Checking external server...');
      setTimeout(() => {
          setError('Record not found. Please check the official BEU Portal below.');
          setLoading(false);
      }, 500);
    }
  };

  const handleDownload = () => {
      window.dispatchEvent(new CustomEvent('showWip'));
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Examination & Results</h2>
        <div className="w-16 h-1 bg-emerald-500 mx-auto mt-3 rounded-full"></div>
        <p className="text-slate-600 dark:text-slate-400 mt-3">Fast access to internal assessments and university semester results.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Checker Area */}
        <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-800 shadow-xl rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 mb-8">
                <div className="p-6 md:p-8 bg-gradient-to-r from-emerald-600 to-teal-700 text-white">
                <form onSubmit={handleCheckResult} className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <label className="block text-xs font-medium text-emerald-100 mb-1 uppercase tracking-wider">University Roll Number</label>
                        <input 
                        type="text" 
                        value={rollNo}
                        onChange={(e) => setRollNo(e.target.value)}
                        placeholder="e.g. 2101 (Demo)" 
                        className="w-full px-4 py-3 rounded-lg text-gray-900 focus:ring-4 focus:ring-emerald-400/50 focus:outline-none font-mono shadow-inner"
                        />
                    </div>
                    <div className="md:self-end">
                        <button 
                        type="submit" 
                        disabled={loading || !rollNo}
                        className="w-full md:w-auto px-8 py-3 bg-slate-900 hover:bg-black text-white rounded-lg font-bold shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:transform-none flex items-center justify-center border border-slate-700"
                        >
                        {loading ? 'Fetching...' : <><Search className="w-5 h-5 mr-2" /> Check Now</>}
                        </button>
                    </div>
                </form>
                <p className="text-[10px] text-emerald-100 mt-3 opacity-80">* Instant Search Enabled. Try Roll: 2101, 2102, admin</p>
                </div>

                <div className="p-6 md:p-8 min-h-[200px] flex items-center justify-center bg-slate-50 dark:bg-slate-900/50">
                    {loading && (
                        <div className="text-center text-emerald-600 dark:text-emerald-400 animate-pulse">
                        <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>Processing request...</p>
                        </div>
                    )}

                    {error && (
                        <div className="text-center w-full">
                            <div className="inline-block text-red-600 bg-red-50 dark:bg-red-900/20 px-6 py-4 rounded-xl border border-red-100 dark:border-red-800 mb-4">
                                <AlertCircle className="w-10 h-10 mx-auto mb-2" />
                                <p className="font-semibold">{error}</p>
                            </div>
                            <div>
                                <a href="http://beu-bih.ac.in/Results.aspx" target="_blank" rel="noreferrer" className="text-emerald-600 hover:underline text-sm font-medium">
                                    Click here to visit BEU Official Website &rarr;
                                </a>
                            </div>
                        </div>
                    )}

                    {result && !loading && (
                        <div className="w-full animate-fadeIn">
                        <div className="flex justify-between items-center mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{result.name}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">B.Tech / {result.sem} Semester</p>
                            </div>
                            <div className={`px-4 py-2 rounded-full text-sm font-bold border ${result.remarks.includes('PASS') ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
                                {result.remarks}
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-center">
                                <p className="text-slate-500 dark:text-slate-400 text-xs uppercase font-bold">Roll Number</p>
                                <p className="text-xl font-mono font-semibold text-slate-900 dark:text-emerald-300 mt-1">{result.roll}</p>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-center">
                                <p className="text-slate-500 dark:text-slate-400 text-xs uppercase font-bold">SGPA</p>
                                <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{result.sgpa}</p>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm text-center">
                                <p className="text-slate-500 dark:text-slate-400 text-xs uppercase font-bold">CGPA</p>
                                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-1">{result.cgpa}</p>
                            </div>
                        </div>

                        <div className="flex justify-center">
                            <button onClick={handleDownload} className="flex items-center px-6 py-2 bg-slate-900 text-white rounded hover:bg-slate-800 transition shadow-lg">
                                <Download className="w-4 h-4 mr-2" /> Download Marksheet
                            </button>
                        </div>
                        </div>
                    )}

                    {!loading && !error && !result && (
                        <div className="text-center text-slate-400">
                        <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-20" />
                        <p>Enter your details above to check result</p>
                        </div>
                    )}
                </div>
            </div>
        </div>

        {/* Right Sidebar: Official Connection */}
        <div className="space-y-6">
             {/* BEU Official Card */}
            <div className="bg-emerald-50 dark:bg-slate-800 border border-emerald-200 dark:border-emerald-900/30 rounded-xl p-6 shadow-md">
                <div className="flex items-center mb-4">
                    <Globe className="w-8 h-8 text-emerald-600 mr-3" />
                    <h3 className="font-bold text-lg text-slate-800 dark:text-white">Bihar Engineering University</h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                    Cannot find your result here? Access the official university database for all semester results, backlog updates, and notifications.
                </p>
                <a 
                  href="http://beu-bih.ac.in/Results.aspx" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full text-center py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition shadow flex items-center justify-center"
                >
                   Open BEU Portal <ExternalLink className="w-4 h-4 ml-2" />
                </a>
            </div>

            {/* Quick Links */}
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm">
                <h4 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center">
                    <BookOpen className="w-4 h-4 mr-2 text-emerald-500" /> Related Links
                </h4>
                <ul className="space-y-3 text-sm">
                    <li><a href="#" className="text-emerald-600 dark:text-emerald-400 hover:underline">Exam Schedule 2025</a></li>
                    <li><a href="#" className="text-emerald-600 dark:text-emerald-400 hover:underline">Syllabus (All Semesters)</a></li>
                    <li><a href="#" className="text-emerald-600 dark:text-emerald-400 hover:underline">Re-evaluation Form</a></li>
                </ul>
            </div>
        </div>

      </div>
    </div>
  );
};

export default ResultChecker;