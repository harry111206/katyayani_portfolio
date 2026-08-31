import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderGit2, ExternalLink, Sparkles, Layers, Cpu, Check, ShieldCheck, Play, Eye } from 'lucide-react';
import { HelloKittySvg } from './HelloKittyMascot';

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: "mudra-ai",
      title: "AI-Powered Mudra Recognition System",
      subtitle: "Smart India Hackathon 2025",
      type: "AI & Computer Vision Mobile App",
      description: "Designed an AI-powered mobile application to recognize Bharatiya Natya mudras from real-time images and videos using computer vision and machine learning algorithms. Employs MediaPipe landmark detection and TensorFlow deep neural models for high-accuracy hand gesture classification.",
      technologies: ["Machine Learning", "Computer Vision", "React Native", "MediaPipe", "TensorFlow"],
      color: "from-blue-600 to-indigo-700",
      lightBg: "bg-blue-50 border-blue-200 text-blue-700",
      highlights: [
        "Real-time hand landmark extraction using MediaPipe pipeline",
        "Bharatiya Natya gesture taxonomy classification model",
        "Cross-platform mobile UI built in React Native",
        "Optimized TensorFlow Lite on-device inference"
      ],
      svgArt: (
        <svg className="w-full h-48 rounded-2xl bg-gradient-to-br from-blue-900 via-slate-900 to-indigo-950 p-6 text-white shadow-inner" viewBox="0 0 400 200">
          <defs>
            <linearGradient id="gridGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <rect width="400" height="200" fill="url(#gridGrad)" rx="12" />
          
          {/* Hand Mesh Skeleton Lines */}
          <circle cx="200" cy="110" r="6" fill="#60A5FA" />
          <circle cx="160" cy="80" r="5" fill="#3B82F6" />
          <circle cx="180" cy="50" r="5" fill="#3B82F6" />
          <circle cx="210" cy="45" r="5" fill="#3B82F6" />
          <circle cx="240" cy="55" r="5" fill="#3B82F6" />
          <circle cx="255" cy="85" r="5" fill="#3B82F6" />

          {/* Connectors */}
          <line x1="200" y1="110" x2="160" y2="80" stroke="#60A5FA" strokeWidth="2" strokeDasharray="4 2" />
          <line x1="200" y1="110" x2="180" y2="50" stroke="#60A5FA" strokeWidth="2" />
          <line x1="200" y1="110" x2="210" y2="45" stroke="#60A5FA" strokeWidth="2" />
          <line x1="200" y1="110" x2="240" y2="55" stroke="#60A5FA" strokeWidth="2" />
          <line x1="200" y1="110" x2="255" y2="85" stroke="#60A5FA" strokeWidth="2" strokeDasharray="4 2" />

          {/* Recognition Bounding Box */}
          <rect x="130" y="30" x2="150" y2="100" width="150" height="110" fill="none" stroke="#3B82F6" strokeWidth="2" strokeDasharray="6 4" rx="8" />
          <text x="140" y="25" fill="#93C5FD" fontSize="11" fontWeight="bold" fontFamily="monospace">MUDRA: PATAKA (98.4%)</text>
        </svg>
      )
    },
    {
      id: "face-rec",
      title: "Face Recognition Attendance System",
      subtitle: "Capstone Project",
      type: "Desktop GUI & Machine Learning",
      description: "Built a real-time facial recognition attendance system using Python, OpenCV, and GUI technologies. Automatically detects student faces from webcam streams, verifies identities against a local database, and logs timestamped attendance records seamlessly.",
      technologies: ["Python", "OpenCV", "GUI Technologies", "Machine Learning"],
      color: "from-indigo-600 to-blue-700",
      lightBg: "bg-indigo-50 border-indigo-200 text-indigo-700",
      highlights: [
        "Real-time webcam video stream face detection",
        "Facial landmark embedding matching via OpenCV",
        "Intuitive GUI interface with automated logs",
        "High accuracy anti-spoofing attendance verification"
      ],
      svgArt: (
        <svg className="w-full h-48 rounded-2xl bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-6 text-white shadow-inner" viewBox="0 0 400 200">
          <rect width="400" height="200" fill="none" rx="12" />
          
          {/* Facial Outline Scanner */}
          <ellipse cx="200" cy="95" rx="45" ry="55" fill="none" stroke="#60A5FA" strokeWidth="2" strokeDasharray="6 3" />
          {/* Corner Markers */}
          <path d="M 140 30 L 140 50 M 140 30 L 160 30" stroke="#3B82F6" strokeWidth="3" fill="none" />
          <path d="M 260 30 L 260 50 M 260 30 L 240 30" stroke="#3B82F6" strokeWidth="3" fill="none" />
          <path d="M 140 160 L 140 140 M 140 160 L 160 160" stroke="#3B82F6" strokeWidth="3" fill="none" />
          <path d="M 260 160 L 260 140 M 260 160 L 240 160" stroke="#3B82F6" strokeWidth="3" fill="none" />

          {/* Eyes & Scanner Line */}
          <circle cx="185" cy="85" r="5" fill="#93C5FD" />
          <circle cx="215" cy="85" r="5" fill="#93C5FD" />
          <line x1="135" y1="95" x2="265" y2="95" stroke="#38BDF8" strokeWidth="2" opacity="0.8" />
          
          <text x="145" y="180" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">ID: VERIFIED | MATCH 99.2%</text>
        </svg>
      )
    }
  ];

  return (
    <section id="projects" className="relative py-24 bg-slate-50/80">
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
            <FolderGit2 className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Projects
          </h2>
          <p className="text-slate-600 mt-3 text-base">
            Smart India Hackathon & Capstone Computer Vision & AI implementations.
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mt-4"></div>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.2, once: false }}
              transition={{ type: "spring", stiffness: 220, damping: 20, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-3xl p-8 border border-slate-200 flex flex-col justify-between group hover:border-blue-400 transition-all duration-300 relative overflow-hidden"
            >
              <div>
                {/* Visual Art Box */}
                <div className="mb-6 overflow-hidden rounded-2xl transform group-hover:scale-[1.02] transition-transform duration-300 shadow-md">
                  {project.svgArt}
                </div>

                {/* Subtitle / Event Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${project.lightBg}`}>
                    {project.subtitle}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {project.type}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Technologies List */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map(tech => (
                    <span key={tech} className="bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-1 rounded-lg">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Project Details</span>
                </button>

                <span className="text-xs font-mono text-slate-400">
                  Project 0{idx + 1}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Detailed Modal popup on View Project button click */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-white rounded-3xl max-w-xl w-full p-8 border border-slate-200 shadow-2xl relative"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-extrabold uppercase text-blue-600 tracking-wider">
                    {selectedProject.subtitle}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200 font-bold"
                >
                  ✕
                </button>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3">Key Technical Features</h4>
              <ul className="space-y-2 mb-6">
                {selectedProject.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <Check className="w-4 h-4 text-blue-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
