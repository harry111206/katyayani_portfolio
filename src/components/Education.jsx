import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen, Sparkles, Star } from 'lucide-react';
import { HelloKittySvg } from './HelloKittyMascot';

export const Education = () => {
  return (
    <section id="education" className="relative py-24 bg-white/70 backdrop-blur-sm border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.2, once: false }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 mb-3">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Education & Qualifications
          </h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mt-4"></div>
        </motion.div>

        {/* Education Highlight Card */}
        <motion.div 
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ amount: 0.2, once: false }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
        >
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-slate-200/90 relative overflow-hidden shadow-xl hover:border-blue-400 transition-all">
            
            {/* Top Right Institution Badge */}
            <div className="absolute top-6 right-6 hidden sm:flex items-center gap-1.5 bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-xs font-bold text-blue-700">Premier Institution</span>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              
              {/* Institution Crest Graphic */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/25">
                <GraduationCap className="w-10 h-10" />
              </div>

              {/* Education Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md">
                    <Calendar className="w-3 h-3" />
                    Graduation: 08/2026
                  </span>
                  <span className="text-xs text-slate-400 font-medium">• Expected</span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 mb-1">
                  Bachelor of Science (B.Sc.)
                </h3>
                <h4 className="text-lg font-bold text-blue-700 mb-2">
                  Computer Science & Data Analytics
                </h4>

                <p className="text-base font-semibold text-slate-700 flex items-center gap-2">
                  <span>Indian Institute of Technology Patna (IIT Patna)</span>
                </p>
              </div>

            </div>

            <div className="w-full h-px bg-slate-100 my-6"></div>

            {/* GPA & Course Focus Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-extrabold text-xl shrink-0">
                  8.67
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Cumulative GPA</span>
                  <span className="text-xs text-slate-500">Out of 10.0 scale</span>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-blue-600 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Core Curriculum</span>
                  <span className="text-xs text-slate-500">Data Analytics, Machine Learning & Algorithms</span>
                </div>
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
