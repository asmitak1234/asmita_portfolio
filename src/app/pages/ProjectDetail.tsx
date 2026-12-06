import { ArrowLeft, ExternalLink, Sparkles, MoveRight, Wrench } from "lucide-react";
import { FaGithub } from 'react-icons/fa';
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { useEffect } from "react";
import { PROJECTS} from "../data/projects";

export function ProjectDetail() {
  const { id } = useParams();
  
  // Find the project from the array instead of the old object
  const foundProject = PROJECTS.find(p => p.id === id);
  // If the ID is wrong, it just defaults to the first project in the array
  const project = foundProject ? foundProject : PROJECTS[0];

  // Force scroll to top on load
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [id]);

  // Set the dynamic page title!
  useEffect(() => {
    document.title = `💡 ${project.title} — Asmita Kumari`;
  }, [project.title]);

  return (
    <div className="w-full min-h-screen pt-12 pb-20 relative overflow-hidden bg-gradient-to-br from-violet-50/50 via-slate-50 to-teal-50/50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950">
      
      {/* --- Interesting Abstract Background Patterns --- */}
      <div className="absolute inset-0 opacity-[0.15] dark:opacity-[0.05]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%238b5cf6\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
      <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-violet-400/10 dark:bg-violet-500/5 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] blur-3xl pointer-events-none -translate-y-1/3 translate-x-1/3 animate-[spin_20s_linear_infinite]"></div>
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-teal-400/10 dark:bg-teal-500/5 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/3 animate-[spin_15s_linear_infinite_reverse]"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <Link 
            to="/#projects" 
            className="inline-flex items-center text-sm font-bold text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-violet-600 dark:hover:bg-violet-500 px-6 py-3 rounded-full shadow-lg transition-all group"
          >
            <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" /> 
            Back to Portfolio
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
        >
          {/* Main Hero Mockup Container */}
          <div className="w-full aspect-video sm:aspect-[21/9] flex items-center justify-center overflow-hidden mb-12 sm:mb-16 relative group rounded-[2rem] sm:rounded-[3rem]">
            {project.featureImageUrl ? (
              <img 
                src={project.featureImageUrl} 
                alt={`${project.title} preview`} 
                className="w-full h-full object-cover shadow-xl" 
              />
            ) : (
              <>
                <div className="absolute inset-0 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-[2rem] sm:rounded-[3rem] group-hover:border-violet-400 transition-colors" />
                <div className="text-slate-400 font-bold tracking-wide z-10 text-xl text-center px-4">
                  [ Feature Image / Project Mockup Placeholder ]
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-200/60 dark:border-slate-800">
            <div className="flex-1 min-w-0 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
              
              <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl sm:rounded-[1.5rem] bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 flex items-center justify-center shadow-inner overflow-hidden">
                {project.logoUrl ? (
                  <img src={project.logoUrl} alt={`${project.title} logo`} className="w-full h-full object-cover" />
                ) : (
                  <span className="font-['Space_Grotesk'] text-2xl sm:text-4xl font-black text-slate-300 dark:text-slate-600">
                    {project.title.charAt(0)}
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0 pr-4">
                <h1 className="font-['Space_Grotesk'] text-[clamp(1.75rem,4vw,4rem)] font-extrabold mb-3 text-slate-900 dark:text-white leading-tight break-normal">                  
                  {project.title}
                </h1>
                <p className="text-base sm:text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
                  {project.tagline}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 shrink-0 mt-2 lg:mt-0 w-full lg:w-auto">
              {project.liveUrl && (
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-4 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-2xl transition-colors shadow-lg shadow-violet-600/20 whitespace-nowrap"
                >
                  <ExternalLink size={20} /> Live Demo
                </motion.a>
              )}
              {project.githubUrl && (
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors whitespace-nowrap"
                >
                  <FaGithub size={20} /> Code
                </motion.a>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-6 sm:space-y-8 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-200/60 dark:border-slate-800"
            >
              <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3 break-words">
                <Sparkles className="text-violet-500 shrink-0" /> Project Overview
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg break-words">
                {project.overview}
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg break-words">
                {project.details}
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 sm:space-y-8"
            >
              <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 rounded-[2.5rem] shadow-xl border border-slate-200/60 dark:border-slate-800">
                <h3 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-3 break-words">
                  <Wrench className="text-teal-500 shrink-0" /> Tools & Tech
                </h3>
                <div className="flex flex-wrap gap-3">
                  {project.techs.map((tech: any) => (
                    <motion.div 
                      whileHover={{ scale: 1.05, y: -2 }}
                      key={tech.name} 
                      className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200/50 dark:border-slate-700/50 shadow-sm"
                    >
                      <img src={tech.iconUrl} alt={tech.name} className="w-5 h-5 object-contain shrink-0" />
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-300 break-words">{tech.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-violet-600 to-teal-500 p-[2px] rounded-[2.5rem] shadow-xl overflow-hidden">
                <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[calc(2.5rem-2px)] h-full">
                  <div className="mb-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-2">
                       Role <MoveRight size={14} />
                    </h3>
                    <p className="text-slate-900 dark:text-white font-bold text-lg sm:text-xl break-words">{project.role}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-2">
                       Timeline <MoveRight size={14} />
                    </h3>
                    <p className="text-slate-900 dark:text-white font-bold text-lg sm:text-xl break-words">{project.timeline}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}