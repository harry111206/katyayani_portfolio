import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  BrainCircuit, 
  Eye, 
  Layout, 
  GitBranch, 
  Terminal, 
  Palette, 
  FileSpreadsheet, 
  BarChart3, 
  FileText, 
  Megaphone,
  Sparkles
} from 'lucide-react';
import { HelloKittySvg } from './HelloKittyMascot';

export const Skills = () => {
  const skillsData = [
    {
      name: "Python",
      category: "Programming & AI",
      icon: Code,
      color: "from-blue-500 to-indigo-600",
      lightBg: "bg-blue-50 border-blue-200 text-blue-700",
      description: "Data Structures, Machine Learning pipelines, Automation & Algorithm design."
    },
    {
      name: "Artificial Intelligence",
      category: "Core Tech",
      icon: BrainCircuit,
      color: "from-indigo-500 to-blue-600",
      lightBg: "bg-indigo-50 border-indigo-200 text-indigo-700",
      description: "Neural Networks, TensorFlow, MediaPipe & predictive modeling."
    },
    {
      name: "OpenCV",
      category: "Computer Vision",
      icon: Eye,
      color: "from-sky-500 to-blue-600",
      lightBg: "bg-sky-50 border-sky-200 text-sky-700",
      description: "Real-time gesture recognition, facial processing & image filtration."
    },
    {
      name: "GUI Development",
      category: "Software Engineering",
      icon: Layout,
      color: "from-blue-600 to-slate-700",
      lightBg: "bg-slate-50 border-slate-200 text-slate-700",
      description: "Desktop user interfaces, user flow design & event-driven GUI apps."
    },
    {
      name: "Git / GitHub",
      category: "Developer Tools",
      icon: GitBranch,
      color: "from-slate-700 to-blue-800",
      lightBg: "bg-slate-100 border-slate-300 text-slate-800",
      description: "Version control, collaborative workflows & open source repository management."
    },
    {
      name: "VS Code",
      category: "Development Environment",
      icon: Terminal,
      color: "from-blue-500 to-sky-600",
      lightBg: "bg-blue-50 border-blue-200 text-blue-700",
      description: "Code debugging, extensions customization & multi-language IDE workflows."
    },
    {
      name: "Canva",
      category: "Design & Media",
      icon: Palette,
      color: "from-blue-400 to-indigo-500",
      lightBg: "bg-blue-50 border-blue-200 text-blue-600",
      description: "Social media graphics, poster layout, branding collateral & event promotion."
    },
    {
      name: "MS Excel",
      category: "Data Tools",
      icon: FileSpreadsheet,
      color: "from-emerald-500 to-teal-600",
      lightBg: "bg-emerald-50 border-emerald-200 text-emerald-700",
      description: "Advanced data manipulation, pivot tables, statistics & formula modeling."
    },
    {
      name: "Data Analytics",
      category: "Data Science",
      icon: BarChart3,
      color: "from-blue-600 to-cyan-600",
      lightBg: "bg-cyan-50 border-cyan-200 text-cyan-700",
      description: "Statistical analysis, trend extraction, data cleaning & visual insights."
    },
    {
      name: "Script Writing",
      category: "Creative Content",
      icon: FileText,
      color: "from-indigo-600 to-blue-700",
      lightBg: "bg-indigo-50 border-indigo-200 text-indigo-700",
      description: "Engaging script production for educational videos, marketing reels & debate forums."
    },
    {
      name: "Digital Marketing",
      category: "Marketing & PR",
      icon: Megaphone,
      color: "from-blue-600 to-indigo-600",
      lightBg: "bg-blue-50 border-blue-200 text-blue-700",
      description: "Cross-platform campaign management, SEO concepts & audience engagement strategy."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 260, damping: 20 }
    }
  };

  return (
    <section id="skills" className="relative py-24 bg-slate-50/80">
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
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">Technical & Creative Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Skills & Expertise
          </h2>
          <p className="text-slate-600 mt-3 text-base">
            Comprehensive skill set spanning AI/ML engineering, computer vision, data analytics, and digital marketing leadership.
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mt-4"></div>
        </motion.div>

        {/* Skills Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.15, once: false }}
        >
          {skillsData.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <motion.div
                key={skill.name}
                variants={cardVariants}
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  boxShadow: "0 20px 30px -10px rgba(37, 99, 235, 0.15)"
                }}
                className="glass-card rounded-2xl p-6 border border-slate-200/90 relative overflow-hidden flex flex-col justify-between group transition-all duration-300"
              >
                {/* Subtle Background Glow */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-blue-100 rounded-full blur-xl group-hover:bg-blue-200/70 transition-colors"></div>

                <div>
                  {/* Top Bar: Icon & Category */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${skill.color} text-white flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${skill.lightBg}`}>
                      {skill.category}
                    </span>
                  </div>

                  {/* Skill Name */}
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {skill.name}
                  </h3>

                  {/* Skill Description */}
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                {/* Bottom Interactive Bar */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <span className="flex items-center gap-1 text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    <Sparkles className="w-3 h-3" />
                    Proficient
                  </span>
                  <span className="text-slate-400 group-hover:text-slate-600">0{index + 1}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
