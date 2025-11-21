import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, LogIn, AlertTriangle } from 'lucide-react';
import { MOCK_USER } from '../data';

interface LoginFormProps {
  onLogin: (user: any) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'student' | 'faculty'>('student');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      // For demo purposes, any login works, but we'll populate with mock user data
      onLogin(MOCK_USER);
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4 bg-slate-50 dark:bg-slate-900">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden max-w-md w-full flex flex-col border border-slate-200 dark:border-slate-700">
        {/* Header */}
        <div className="bg-emerald-900 p-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-emerald-600 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="relative z-10">
            <div className="w-20 h-20 bg-white rounded-full mx-auto flex items-center justify-center mb-4 p-2 shadow-lg">
               <img src="https://upload.wikimedia.org/wikipedia/commons/9/99/Emblem_of_Bihar.svg" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <h2 className="text-white text-2xl font-bold">Student Portal</h2>
            <p className="text-emerald-100 text-sm mt-1">Government Engineering College, Sheikhpura</p>
          </div>
        </div>

        {/* Form */}
        <div className="p-8">
          <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg flex items-start">
             <AlertTriangle className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2 flex-shrink-0 mt-0.5" />
             <p className="text-xs text-blue-700 dark:text-blue-300">
               <strong>Demo Access:</strong> Click "Secure Login" to enter the dashboard simulation. No password required.
             </p>
          </div>

          {/* Role Switcher */}
          <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-lg mb-6">
            <button 
              onClick={() => setRole('student')}
              className={`flex-1 py-2 text-sm font-bold rounded-md transition ${role === 'student' ? 'bg-white dark:bg-slate-600 shadow text-emerald-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
            >
              Student
            </button>
            <button 
              onClick={() => setRole('faculty')}
              className={`flex-1 py-2 text-sm font-bold rounded-md transition ${role === 'faculty' ? 'bg-white dark:bg-slate-600 shadow text-emerald-800 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
            >
              Faculty
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                {role === 'student' ? 'Registration No. / Email' : 'Employee ID / Email'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-700 dark:text-white text-sm transition shadow-sm"
                  placeholder={role === 'student' ? 'e.g. 2101054321' : 'e.g. EMP101'}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-10 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 dark:bg-slate-700 dark:text-white text-sm transition shadow-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <div className="flex justify-end mt-1">
                <a href="#" className="text-xs text-emerald-600 hover:text-emerald-800 dark:text-emerald-400 font-medium">Forgot Password?</a>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-md text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition transform hover:-translate-y-0.5 disabled:opacity-70 disabled:transform-none"
            >
              {isLoading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Authenticating...
                </span>
              ) : (
                <>
                  <LogIn className="w-4 h-4 mr-2" /> Secure Login
                </>
              )}
            </button>
          </form>
          
          <div className="mt-6 text-center">
             <p className="text-xs text-slate-500 dark:text-slate-400">
               By logging in, you agree to our <a href="#" className="underline hover:text-emerald-500">Terms of Service</a> and <a href="#" className="underline hover:text-emerald-500">Privacy Policy</a>.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
