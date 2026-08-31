import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Video, Users, GraduationCap, Code2, Globe } from 'lucide-react';
import { HelloKittySvg } from './HelloKittyMascot';

export const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const leftItemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 260, damping: 20 } }
  };

  const rightItemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 260, damping: 20 } }
  };

  const centerItemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="relative py-24 bg-white/70 backdrop-blur-sm border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          variants={centerItemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2, once: false }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 mb-3">
            <HelloKittySvg className="w-4 h-4" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">Get To Know Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            About Katyayani Mishra
          </h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mt-4"></div>
        </motion.div>

        {/* Content Grid */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2, once: false }}
        >
          
          {/* Left Text Column */}
          <motion.div className="lg:col-span-7 space-y-6" variants={leftItemVariants}>
            <div className="glass-card p-8 rounded-3xl relative overflow-hidden border border-slate-200">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-0 opacity-60"></div>

              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-blue-600" />
                <span>Academic & Professional Profile</span>
              </h3>

              <p className="text-slate-600 text-base leading-relaxed mb-4">
                I am a driven undergraduate student pursuing a <strong className="text-slate-900">B.Sc. in Computer Science & Data Analytics at Indian Institute of Technology Patna (IIT Patna)</strong> with a strong academic record (<strong className="text-blue-700">GPA 8.67</strong>). My work bridges technical intelligence in computer vision and artificial intelligence with creative leadership and public relations.
              </p>

              <p className="text-slate-600 text-base leading-relaxed mb-4">
                From engineering real-time computer vision systems like the <strong className="text-slate-900">AI-Powered Bharatiya Natya Mudra Recognition System</strong> for Smart India Hackathon 2025 to leading institutional public relations for IIT Patna’s summer fest <strong className="text-slate-900">Phoenix</strong>, I thrive at the intersection of technological innovation, data-driven strategy, and media communication.
              </p>

              <p className="text-slate-600 text-base leading-relaxed">
                As the General Secretary of Vaani Debate Club, I directed major forums like <strong className="text-slate-900">"Manthan"</strong> and orchestrated an international delegation summit <strong className="text-slate-900">"Think India"</strong>. Simultaneously, I work as a Digital Marketing Intern at IMS Patna and Social Media Manager at London Institute of Actuary, crafting engaging scripts and multi-platform video content.
              </p>
            </div>
          </motion.div>

          {/* Right Cards Column: Animated Stats & Subtle Feature Cards */}
          <motion.div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4" variants={rightItemVariants}>
            
            {/* Stat Card 1 */}
            <motion.div 
              className="glass-card p-6 rounded-2xl border border-slate-200 hover:border-blue-300 transition-all group"
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Brain className="w-5 h-5" />
              </div>
              <span className="block text-2xl font-extrabold text-slate-900 mb-1">8.67</span>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider block mb-1">Academic Excellence</span>
              <span className="text-xs text-slate-500">GPA at IIT Patna (CS & Data Analytics)</span>
            </motion.div>

            {/* Stat Card 2 */}
            <motion.div 
              className="glass-card p-6 rounded-2xl border border-slate-200 hover:border-blue-300 transition-all group"
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="block text-2xl font-extrabold text-slate-900 mb-1">SIH 2025</span>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider block mb-1">Hackathon finalist</span>
              <span className="text-xs text-slate-500">Computer Vision & Mudra AI</span>
            </motion.div>

            {/* Stat Card 3 */}
            <motion.div 
              className="glass-card p-6 rounded-2xl border border-slate-200 hover:border-blue-300 transition-all group"
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Video className="w-5 h-5" />
              </div>
              <span className="block text-2xl font-extrabold text-slate-900 mb-1">Media & Script</span>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider block mb-1">Content Strategy</span>
              <span className="text-xs text-slate-500">IMS Patna & London Inst. of Actuary</span>
            </motion.div>

            {/* Stat Card 4 */}
            <motion.div 
              className="glass-card p-6 rounded-2xl border border-slate-200 hover:border-blue-300 transition-all group"
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </div>
              <span className="block text-2xl font-extrabold text-slate-900 mb-1">Global Summit</span>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider block mb-1">Event Leadership</span>
              <span className="text-xs text-slate-500">Think India Summit & Phoenix Fest</span>
            </motion.div>

          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};
