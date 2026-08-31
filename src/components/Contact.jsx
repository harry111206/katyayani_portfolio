import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Copy, Check, Send, Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { HelloKittyMascot, HelloKittySvg } from './HelloKittyMascot';

const LinkedInIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

export const Contact = () => {
  const [copiedField, setCopiedField] = useState(null);

  const contactInfo = {
    email: "katyayanim23@gmail.com",
    phone: "+91 979851027",
    linkedin: "https://www.linkedin.com/in/katyayani-mishra-959068360"
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedField(type);
    
    // Trigger festive confetti burst
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#2563eb', '#60a5fa', '#93c5fd']
    });

    setTimeout(() => setCopiedField(null), 2500);
  };

  return (
    <section id="contact" className="relative py-24 bg-slate-900 text-white overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.2, once: false }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 mb-3">
            <HelloKittySvg className="w-5 h-5" />
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let's Connect & Collaborate
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            Open to internship opportunities, research collaborations in AI/Data Science, and media project consulting.
          </p>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full mt-4"></div>
        </motion.div>

        {/* Contact Buttons Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.2, once: false }}
          transition={{ duration: 0.5, staggerChildren: 0.1 }}
        >
          
          {/* Email Card */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6 flex flex-col items-center text-center group hover:border-blue-500 transition-all shadow-xl"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Mail className="w-6 h-6" />
            </div>

            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">Email Address</span>
            <span className="text-sm font-semibold text-slate-200 mb-6 break-all">
              {contactInfo.email}
            </span>

            <div className="flex items-center gap-2 w-full mt-auto">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>

              <button
                onClick={() => handleCopy(contactInfo.email, 'email')}
                className="p-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors"
                title="Copy Email"
              >
                {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6 flex flex-col items-center text-center group hover:border-blue-500 transition-all shadow-xl"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Phone className="w-6 h-6" />
            </div>

            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">Phone Contact</span>
            <span className="text-sm font-semibold text-slate-200 mb-6">
              {contactInfo.phone}
            </span>

            <div className="flex items-center gap-2 w-full mt-auto">
              <a
                href={`tel:${contactInfo.phone}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>

              <button
                onClick={() => handleCopy(contactInfo.phone, 'phone')}
                className="p-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors"
                title="Copy Phone"
              >
                {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>

          {/* LinkedIn Card */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6 flex flex-col items-center text-center group hover:border-blue-500 transition-all shadow-xl"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <LinkedInIcon className="w-6 h-6" />
            </div>

            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">LinkedIn Profile</span>
            <span className="text-sm font-semibold text-slate-200 mb-6 truncate max-w-full">
              katyayani-mishra
            </span>

            <div className="flex items-center gap-2 w-full mt-auto">
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all"
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
                <span>View Profile</span>
              </a>

              <button
                onClick={() => handleCopy(contactInfo.linkedin, 'linkedin')}
                className="p-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors"
                title="Copy LinkedIn URL"
              >
                {copiedField === 'linkedin' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </motion.div>

        </motion.div>

        {/* Footer info */}
        <div className="mt-20 pt-8 border-t border-slate-800 text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <HelloKittySvg className="w-5 h-5" />
            <span>© {new Date().getFullYear()} Katyayani Mishra. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-1">
            <span>Built with React, Framer Motion & Tailwind</span>
          </div>
        </div>

      </div>
    </section>
  );
};
