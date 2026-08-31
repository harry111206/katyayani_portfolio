import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Award, Code, Video } from 'lucide-react';
import { HelloKittySvg } from './HelloKittyMascot';

const LinkedInIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const Hero = () => {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const leftItemVariants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 260, damping: 20 }
    },
  };

  const rightItemVariants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 260, damping: 20 }
    },
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2, once: false }}
        >
          {/* Left Column: Intro & Call to Actions */}
          <motion.div className="lg:col-span-7 flex flex-col items-start text-left" variants={leftItemVariants}>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-5"
              variants={leftItemVariants}
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600">Katyayani Mishra</span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed mb-8 max-w-2xl"
              variants={leftItemVariants}
            >
              AI & Data Analytics undergraduate at <span className="font-semibold text-slate-800">IIT Patna</span> (GPA 8.67). Combining technical expertise in <span className="font-medium text-blue-700">Computer Vision & Machine Learning</span> with high-impact leadership in <span className="font-medium text-slate-800">Digital Marketing, PR & Event Direction</span>.
            </motion.p>

            <motion.div className="flex flex-wrap gap-2.5 mb-8" variants={leftItemVariants}>
              <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200/80 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 shadow-sm">
                <Code className="w-3.5 h-3.5 text-blue-600" />
                <span>SIH 2025 AI Developer</span>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200/80 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 shadow-sm">
                <Video className="w-3.5 h-3.5 text-blue-600" />
                <span>Digital Marketer & PR Lead</span>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200/80 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 shadow-sm">
                <Award className="w-3.5 h-3.5 text-blue-600" />
                <span>General Secretary | Vaani</span>
              </div>
            </motion.div>

            <motion.div className="flex flex-wrap items-center gap-4 w-full sm:w-auto" variants={leftItemVariants}>
              <motion.button
                onClick={scrollToProjects}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-all"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4" />
              </motion.button>

              <motion.a
                href="https://www.linkedin.com/in/katyayani-mishra-959068360"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white text-slate-800 border border-slate-300 font-bold text-sm shadow-sm hover:border-blue-300 hover:text-blue-600 hover:shadow-md transition-all"
              >
                <LinkedInIcon className="w-4 h-4 text-blue-600" />
                <span>LinkedIn</span>
              </motion.a>
            </motion.div>

          </motion.div>

          {/* Right Column: Full-Frame Profile Image */}
          <motion.div className="lg:col-span-5 flex flex-col items-center justify-center" variants={rightItemVariants}>
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border-4 border-white shadow-2xl group hover:border-blue-300 transition-all duration-300">

              {/* Image filling the entire container */}
              <img
                src="https://i.postimg.cc/bwRdRNPF/IMG-20260831-WA0058.jpg"
                alt="Katyayani Mishra"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 z-0"
              />

              {/* Slight dark gradient at bottom to make the badge pop */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10 pointer-events-none"></div>

              {/* Corner Accents on top of the image */}
              <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-white/90 rounded-tl z-20"></div>
              <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-white/90 rounded-tr z-20"></div>
              <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-white/90 rounded-bl z-20"></div>
              <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-white/90 rounded-br z-20"></div>

              {/* Animated Floating Hello Kitty Peek Element */}
              <motion.div
                className="absolute top-6 -right-2 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full border border-blue-100 shadow-lg flex items-center gap-1.5 z-30"
                animate={{
                  y: [0, -6, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <HelloKittySvg className="w-7 h-7" />
                <span className="text-[11px] font-bold text-slate-700">Meow! 🐾</span>
              </motion.div>


            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};