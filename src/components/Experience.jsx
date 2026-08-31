import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Award, Users, Megaphone, Video, ChevronRight } from 'lucide-react';
import { HelloKittySvg } from './HelloKittyMascot';

export const Experience = () => {
  const experiences = [
    {
      company: "IMSPatna",
      role: "Digital Marketing Intern",
      period: "Current",
      badge: "Internship",
      icon: Megaphone,
      accentColor: "border-blue-500 text-blue-600 bg-blue-50",
      bullets: [
        "Collected innovative marketing ideas and campaign strategies",
        "Engaging script writing for digital content and promotional media",
        "Created promotional and educational videos to drive brand reach"
      ]
    },
    {
      company: "LondonInstituteOfActuary",
      role: "Social Media Manager Intern",
      period: "Current",
      badge: "Internship",
      icon: Video,
      accentColor: "border-indigo-500 text-indigo-600 bg-indigo-50",
      bullets: [
        "Video editing for platform-optimized social media posts",
        "Conceived and executed creative digital marketing ideas",
        "Handled and managed social media channels across multiple platforms"
      ]
    },
    {
      company: "Student Technical Council of IIT Patna",
      role: "PR Lead",
      period: "Current",
      badge: "IIT Patna Leadership",
      icon: Users,
      accentColor: "border-sky-500 text-sky-600 bg-sky-50",
      bullets: [
        "Led public relations and outreach strategies for the Student Technical Council",
        "Conducted summer fest Phoenix featuring tech and cultural competitions",
        "Managed cross-functional student teams and institutional branding"
      ]
    },
    {
      company: "Vaani Debate Club",
      role: "General Secretary",
      period: "Leadership Role",
      badge: "Executive Officer",
      icon: Award,
      accentColor: "border-blue-700 text-blue-800 bg-blue-100",
      bullets: [
        "Directed overall club operations and successfully led the execution of two major institutional events, including the flagship forum 'Manthan.'",
        "Orchestrated a global 'Think India' summit, managing logistics and facilitating cross-cultural dialogue for an international delegation of students."
      ]
    }
  ];

  return (
    <section id="experience" className="relative py-24 bg-white/70 backdrop-blur-sm border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.2, once: false }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 mb-3">
            <Briefcase className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">Career & Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Work & Experience
          </h2>
          <p className="text-slate-600 mt-3 text-base">
            Professional internships, technical council leadership, and institutional management.
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mt-4"></div>
        </motion.div>

        {/* Vertical Timeline Container */}
        <div className="relative">
          {/* Central Vertical Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-blue-400 to-indigo-300 -translate-x-1/2"></div>
          
          <div className="space-y-12 lg:space-y-16">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              const IconComp = exp.icon;

              return (
                <motion.div
                  key={exp.company + exp.role}
                  className={`relative flex flex-col lg:flex-row items-center ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                  initial={{ opacity: 0, x: isEven ? 80 : -80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ amount: 0.2, once: false }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                >
                  
                  {/* Timeline Badge Center Node (Desktop) */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-blue-500 items-center justify-center z-20 shadow-md shadow-blue-500/20">
                    <IconComp className="w-5 h-5 text-blue-600" />
                  </div>

                  {/* Half Width Content Card Container */}
                  <div className="w-full lg:w-[calc(50%-2.5rem)]">
                    <motion.div 
                      className="glass-card rounded-3xl p-7 border border-slate-200 relative group hover:border-blue-400 transition-all duration-300"
                      whileHover={{ y: -4, scale: 1.01 }}
                    >
                      {/* Top Bar: Company & Role */}
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <div>
                          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 block mb-0.5">
                            {exp.company}
                          </span>
                          <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                            {exp.role}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${exp.accentColor}`}>
                            {exp.badge}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      <div className="w-full h-px bg-slate-100 my-4"></div>

                      {/* Bullet List */}
                      <ul className="space-y-2.5">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Footer accent */}
                      <div className="mt-5 pt-3 flex items-center justify-between text-xs text-slate-400">
                        <span className="flex items-center gap-1 text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
                          <span>Key Responsibilities</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                        <span>0{index + 1}</span>
                      </div>

                    </motion.div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
