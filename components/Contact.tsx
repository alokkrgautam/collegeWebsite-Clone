import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent to the administration.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Contact Us</h2>
        <div className="w-16 h-1 bg-emerald-500 mx-auto mt-3 rounded-full"></div>
        <p className="text-slate-600 dark:text-slate-400 mt-3">Get in touch with the administration for admissions, queries, or feedback.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Info Column */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border-l-4 border-emerald-500">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-emerald-500" /> Campus Address
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Government Engineering College,<br/>
              Campus at Bazidpur, Sheikhpura,<br/>
              Bihar, India - 811105
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
             <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
              <Phone className="w-5 h-5 mr-2 text-blue-500" /> Contact Numbers
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-2">
              <strong className="block text-slate-800 dark:text-slate-200">Admission Cell:</strong> +91-1234567890
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              <strong className="block text-slate-800 dark:text-slate-200">Administration:</strong> +91-0987654321
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border-l-4 border-purple-500">
             <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-purple-500" /> Office Hours
            </h3>
            <p className="text-slate-600 dark:text-slate-300">
              Monday - Saturday: 10:00 AM - 05:00 PM<br/>
              <span className="text-sm text-slate-500 dark:text-slate-500">(Closed on Sundays & Public Holidays)</span>
            </p>
          </div>
        </div>

        {/* Form Column */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700">
           <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send us a Message</h3>
           <form onSubmit={handleSubmit} className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                    placeholder="john@example.com"
                  />
                </div>
             </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                <input 
                  type="text" 
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
                  placeholder="Admissions Query"
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                <textarea 
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition resize-none"
                  placeholder="How can we help you?"
                ></textarea>
             </div>
             <button type="submit" className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-md transition transform hover:-translate-y-1 flex items-center justify-center">
               <Send className="w-4 h-4 mr-2" /> Send Message
             </button>
           </form>
        </div>
      </div>
      
      {/* Map Section */}
      <div className="mt-12 bg-white dark:bg-slate-800 p-2 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
         <div className="w-full h-80 rounded-lg overflow-hidden">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.0!2d85.855!3d25.132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3AGovernment%20Engineering%20College%20Sheikhpura!5e0!3m2!1sen!2sin&q=Government+Engineering+College+Sheikhpura+Bazidpur" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="GEC Sheikhpura Campus Map"
                className="grayscale hover:grayscale-0 transition duration-500"
              ></iframe>
         </div>
      </div>
    </div>
  );
};

export default Contact;