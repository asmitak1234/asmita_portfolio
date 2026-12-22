import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, Download, Mail, MapPin, 
  Sparkles, MoveRight, GraduationCap, Award, ExternalLink, 
  MessageSquare, Star, Send, Briefcase, FolderGit2, Music, Leaf, Wand2, Feather
} from "lucide-react"; // Compass, Heart, Coffee, Sun, Palette, Terminal, Zap, Gem, Atom, Orbit, Stars, ImagePlus, UserCircle
import {FaGithub, FaLinkedin} from 'react-icons/fa';
import { db } from "../../firebase"; // This points to the firebase.js file
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "firebase/firestore";
import toast, { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {PROJECTS} from "../data/projects";
import { Lottie } from "lottie-react";
import Wave from "../../assets/animations/Wave.json";
import Skills from "../../assets/animations/Skills.json";
import Experience from "../../assets/animations/Experience.json";
import Education from "../../assets/animations/Education.json";
import Draw from "../../assets/animations/Draw.json";
import Musics from "../../assets/animations/Musics.json";
import Nature from "../../assets/animations/Nature.json";

const ROLES = ["Full Stack Developer", "UI/UX Enthusiast", "Problem Solver", "Data Enthusiast"];

const SKILLS = [
  { name: "JavaScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", border: "border-[#F7DF1E]/30", shadow: "hover:shadow-[#F7DF1E]/20" },
  { name: "TypeScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", border: "border-[#3178C6]/30", shadow: "hover:shadow-[#3178C6]/20" },
  { name: "React", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", border: "border-[#61DAFB]/30", shadow: "hover:shadow-[#61DAFB]/20" },
  { name: "Node.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", border: "border-[#339933]/30", shadow: "hover:shadow-[#339933]/20" },
  { name: "HTML5", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", border: "border-[#E34F26]/30", shadow: "hover:shadow-[#E34F26]/20" },
  { name: "CSS3", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", border: "border-[#1572B6]/30", shadow: "hover:shadow-[#1572B6]/20" },
  { name: "Python", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", border: "border-[#3776AB]/30", shadow: "hover:shadow-[#3776AB]/20" },
  { name: "Tailwind", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg", border: "border-[#06B6D4]/30", shadow: "hover:shadow-[#06B6D4]/20" },
  { name: "Java", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", border: "border-[#007396]/30", shadow: "hover:shadow-[#007396]/20" },
  { name: "C++", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg", border: "border-[#00599C]/30", shadow: "hover:shadow-[#00599C]/20" },
  { name: "MySQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg", border: "border-[#4479A1]/30", shadow: "hover:shadow-[#4479A1]/20" },
  { name: "MS Excel", iconUrl: "https://api.iconify.design/vscode-icons/file-type-excel.svg", border: "border-[#217346]/30", shadow: "hover:shadow-[#217346]/20" },
  { name: "Git", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg", border: "border-[#F05032]/30", shadow: "hover:shadow-[#F05032]/20" },
  { name: "Docker", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg", border: "border-[#2496ED]/30", shadow: "hover:shadow-[#2496ED]/20" },
  { name: "Firebase", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg", border: "border-[#FFCA28]/30", shadow: "hover:shadow-[#FFCA28]/20" },
  { name: "Vercel", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg", border: "border-[#71717A]/30", shadow: "hover:shadow-[#71717A]/20" },
];

export function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [age, setAge] = useState<number>(0);

  useEffect(() => {
      const defaultTitle = "Asmita Kumari • Full Stack Developer ✨";
      document.title = defaultTitle;

      const handleVisibilityChange = () => {
        if (document.hidden) {
          document.title = "👋 Come back soon! — Asmita";
        } else {
          document.title = defaultTitle;
        }
      };

      document.addEventListener("visibilitychange", handleVisibilityChange);
      return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
    }, []);

  useEffect(() => {
    const dob = new Date('2005-02-22');
    const month_diff = Date.now() - dob.getTime();
    const age_dt = new Date(month_diff); 
    const year = age_dt.getUTCFullYear();
    const calculatedAge = Math.abs(year - 1970);
    setAge(calculatedAge);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const [reviews, setReviews] = useState<any[]>([]);
  const [newReview, setNewReview] = useState({ name: "", role: "", text: "" });
  const [reviewRating, setReviewRating] = useState(5);

  // Fetch reviews in real-time from Firebase
  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      setReviews(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
  }, []);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "reviews"), {
        ...newReview,
        rating: reviewRating,
        createdAt: serverTimestamp()
      });
      toast.success(" Thank You for Posting Your Experience ! 💖✨");
      setNewReview({ name: "", role: "", text: "" });
      setReviewRating(5);
    } catch (error) {
      toast.error("Failed to post review. Please try again.");
    }
  };

  const palettePattern = `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" fill="none" stroke="#808080" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(30 30) rotate(-18) scale(1.6) translate(-12 -12)"><circle cx="13.5" cy="6.5" r="1.2" fill="#808080" stroke="none"/><circle cx="17.5" cy="10.5" r="1.2" fill="#808080" stroke="none"/><circle cx="8.5" cy="7.5" r="1.2" fill="#808080" stroke="none"/><circle cx="6.5" cy="12.5" r="1.2" fill="#808080" stroke="none"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></g><g transform="translate(90 90) rotate(18) scale(1.6) translate(-12 -12)"><circle cx="13.5" cy="6.5" r="1.2" fill="#808080" stroke="none"/><circle cx="17.5" cy="10.5" r="1.2" fill="#808080" stroke="none"/><circle cx="8.5" cy="7.5" r="1.2" fill="#808080" stroke="none"/><circle cx="6.5" cy="12.5" r="1.2" fill="#808080" stroke="none"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></g></svg>`
  )}")`;

  return (
    <div className="w-full relative overflow-x-hidden bg-gradient-to-br from-violet-50/40 via-slate-50 to-teal-50/40 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950 transition-colors duration-300">
      
      {/* Hero/About Section */}
      <section id="about" className="pt-8 pb-8 md:pt-24 md:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 w-64 h-64 bg-violet-600/50 dark:bg-violet-400/20 rounded-full blur-3xl pointer-events-none"
        />
        <motion.div 
          animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }} 
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-10 w-72 h-72 bg-teal-500/40 dark:bg-teal-400/20 rounded-full blur-3xl pointer-events-none"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100, y: 50 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="w-full max-w-full overflow-hidden"
          >
            <h1 className="font-['Space_Grotesk'] text-[clamp(2rem,6vw,5rem)] font-extrabold tracking-tight mb-6 leading-[1.1] break-normal w-full text-slate-900 dark:text-white">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-teal-400 dark:from-violet-400 dark:to-teal-300">Asmita</span>
              <br />
              <div className="h-[1.2em] relative overflow-hidden mt-2 max-w-full">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease: "anticipate" }}
                    className="absolute inset-0 text-slate-500 dark:text-slate-400 text-2xl sm:text-3xl md:text-5xl font-bold whitespace-nowrap overflow-hidden text-ellipsis w-full"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed max-w-lg font-medium mt-4 break-words">
              At {age}, I craft graceful, high-performance software that turns complex systems into quiet, everyday utility. Uniting refined design with resilient backend engineering, I build intuitive applications that solve real-world problems for everyday people.
            </p>
            <div className="flex flex-row flex-wrap justify-start items-center gap-3 sm:gap-4 w-auto max-w-full">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects" 
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-violet-600/20 whitespace-nowrap"
              >
                View Work <ArrowRight size={18} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/AsmitaKumariResume.pdf" 
                download="AsmitaKumari_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold rounded-xl transition-colors shadow-lg shadow-slate-900/20 dark:shadow-white/20 whitespace-nowrap"
              >
                <Download size={18} /> Resume
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact" 
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-semibold rounded-xl transition-colors whitespace-nowrap"
              >
                Get in Touch <MessageSquare size={18} />
              </motion.a>
            </div>
          </motion.div>
          
          <motion.div
            className="flex justify-center md:justify-end relative w-full"
            initial={{ opacity: 0, scale: 0.5, rotate: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, type: "spring" }}
          >
            {/* Transparent placeholder perfectly embedded */}
            {/* <div className="w-full max-w-sm sm:max-w-md aspect-square flex items-center justify-center relative overflow-hidden group bg-transparent">
              <div className="absolute inset-0 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-[3rem] group-hover:border-violet-400 transition-colors" />
              <div className="px-4 text-center text-sm text-slate-500 font-semibold tracking-wide">
                [ Placeholder: Transparent Animated Dev GIF ]
              </div>
            </div> */}
            {/* Transparent Lottie animation seamlessly embedded */}
            <div className="w-full max-w-md sm:max-w-lg md:max-w-full aspect-square flex items-center justify-center relative bg-transparent">
              <Lottie 
                src={Wave} 
                autoplay 
                loop 
                className="w-full h-full scale-110 lg:scale-125"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-7 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.18] dark:opacity-[0.15] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
          
          {/* MOBILE ONLY HEADER */}
          <div className="md:hidden w-full mb-8 px-2 text-center">
            <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,5vw,2.5rem)] font-bold mb-3 flex flex-wrap items-center justify-center gap-3 text-slate-900 dark:text-white break-words">
              <Sparkles className="text-teal-500 shrink-0 w-10 h-10" /> Technical <span className="text-teal-600 dark:text-teal-400">Stack</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm break-words">
              I specialize in modern web technologies and foundational programming, ensuring robust solutions from the UI down to the database.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Transparent embedded placeholder - Now Order 1 on Mobile */}
            {/* <motion.div 
              initial={{ opacity: 0, x: -100 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
              className="order-1 md:order-1 flex justify-center md:justify-start"
            >
              <div className="w-full max-w-sm aspect-[4/3] flex items-center justify-center relative overflow-hidden group bg-transparent">
                 <div className="absolute inset-0 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-[2.5rem] group-hover:border-teal-400 transition-colors" />
                 <div className="text-slate-400 dark:text-slate-500 font-medium text-sm text-center px-4 relative z-10">
                  [ Placeholder: Transparent "Coding Construction" Animation ]
                 </div>
              </div>
            </motion.div> */}

            {/* Transparent Lottie animation - Now Order 1 on Mobile */}
            <motion.div 
              initial={{ opacity: 0, x: -100 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
              className="order-1 md:order-1 flex justify-center md:justify-start relative w-full"
            >
              <div className="w-full max-w-lg md:max-w-full h-78 sm:h-84 md:h-[30rem] lg:h-[32rem] flex items-center justify-center relative bg-transparent">
                <Lottie 
                  src={Skills} 
                  autoplay 
                  loop 
                  className="w-full h-full scale-115"
                />
              </div>
            </motion.div>

            {/* Core Content - Now Order 2 on Mobile */}
            <motion.div 
              initial={{ opacity: 0, x: 100 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
              className="order-2 md:order-2 w-full"
            >
              {/* DESKTOP ONLY HEADER */}
              <div className="hidden md:block mb-8">
                <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,5vw,2.5rem)] font-bold mb-6 flex flex-wrap items-center justify-start gap-3 text-slate-900 dark:text-white break-words px-2">
                  <Sparkles className="text-teal-500 shrink-0 w-12 h-12" /> Technical <span className="text-teal-600 dark:text-teal-400">Stack</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-lg break-words">
                  I specialize in modern web technologies and foundational programming, ensuring robust solutions from the UI down to the database.
                </p>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-5 p-2 overflow-visible">
                {SKILLS.map((skill, i) => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.1 }}
                    transition={{ delay: (i % 4) * 0.1, type: "spring", stiffness: 200 }}
                    whileHover={{ y: -8, scale: 1.05 }}
                    key={skill.name} 
                    className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-slate-100/90 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-300/60 dark:border-slate-700/50 transition-all cursor-crosshair group ${skill.border} ${skill.shadow} hover:shadow-xl`}
                  >
                     <div className={`w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300 drop-shadow-sm`}>
                       <img src={skill.iconUrl} alt={skill.name} className="w-full h-full object-contain" />
                     </div>
                     <span className="text-[10px] sm:text-[11px] font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest text-center break-words">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-7 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-10 bg-[linear-gradient(135deg,#808080_25%,transparent_25%),linear-gradient(225deg,#808080_25%,transparent_25%),linear-gradient(45deg,#808080_25%,transparent_25%),linear-gradient(315deg,#808080_25%,transparent_25%)] bg-[length:40px_40px] bg-[position:20px_0,20px_0,0_0,0_0]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
          
          {/* MOBILE ONLY HEADER */}
          <div className="md:hidden w-full mb-8 px-2 text-center">
            <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,5vw,2.5rem)] font-bold flex flex-wrap items-center justify-center gap-3 text-slate-900 dark:text-white break-words w-full">
              <Briefcase className="text-violet-500 shrink-0 w-10 h-10" /> Professional <span className="text-violet-600 dark:text-violet-400">Experience</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-[1.25fr_0.75fr] gap-8 lg:gap-12 items-center">
            
            {/* The Asset - Now Order 1 on Mobile, Order 2 on Desktop */}
            <motion.div 
              initial={{ opacity: 0, x: 100, rotate: 5 }} 
              whileInView={{ opacity: 1, x: 0, rotate: 0 }} 
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="order-1 md:order-2 flex justify-center md:justify-end w-full"
            >
              {/* Transparent placeholder perfectly embedded */}
              {/* <div className="w-full max-w-sm aspect-[4/3] flex items-center justify-center relative overflow-hidden group bg-transparent">
                 <div className="absolute inset-0 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-[2.5rem] group-hover:border-violet-400 transition-colors" />
                 <div className="text-slate-400 dark:text-slate-500 font-medium text-sm text-center px-4 relative z-10">
                  [ Placeholder: Transparent Experience GIF ]
                 </div>
              </div> */}
              <div className="w-full max-w-md md:max-w-full h-72 sm:h-80 md:h-[24rem] flex items-center justify-center relative bg-transparent">
                <Lottie 
                  src={Experience} 
                  autoplay 
                  loop 
                  className="w-full h-full scale-110"
                />
              </div>
            </motion.div>

            {/* Core Content - Order 2 on Mobile, Order 1 on Desktop */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="order-2 md:order-1 w-full min-w-0"
            >
              {/* DESKTOP ONLY HEADER */}
              <div className="hidden md:block mb-8">
                <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold flex items-center justify-start gap-3 text-slate-900 dark:text-white whitespace-nowrap px-2">
                  <Briefcase className="text-violet-500 shrink-0 w-10 h-10 lg:w-12 lg:h-12" /> Professional <span className="text-violet-600 dark:text-violet-400">Experience</span>
                </h2>
              </div>
              
              <div className="space-y-5 mb-3">
                {[
                  {
                    role: "Full Stack Web Development Intern",
                    company: "GenZ EducateWing",
                    period: "July,2025 - September, 2025",
                    desc: "Independently built two responsive full-stack web applications using React.js, Django, and MySQL with multi-user authentication and full CRUD workflows: 'E-Krisshak', connecting landowners with district farmers across India for fair crop pricing and appointment details, and 'LineUp', an intuitive task manager for organizing daily schedules by status and time."
                  },
                  {
                    role: "Front-End Web Development Intern",
                    company: "Coding Raja Technologies",
                    period: "June, 2024 - July, 2024",
                    desc: "Developed two responsive, user-centric web applications designed to simplify everyday tasks and elevate daily routines: 'EasyResumes', a free React.js resume builder with customizable templates and instant downloads, and 'Musicana', an interactive music player supporting custom track uploads, built-in songs, and full playback controls."
                  }
                ].map((job, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.1 }}
                    transition={{ delay: i * 0.2, type: "spring" }}
                    whileHover={{ x: 10, scale: 1.02 }}
                    key={i} 
                    className="p-5 sm:p-6 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl sm:rounded-[2rem] border border-slate-200/50 dark:border-slate-700/50 transition-shadow duration-300 shadow-sm hover:shadow-xl hover:shadow-violet-600/20 dark:hover:shadow-violet-400/20 max-w-full overflow-hidden"
                  >
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white break-words">{job.role}</h3>
                    <div className="text-violet-600 dark:text-violet-400 font-bold text-sm mb-3 mt-1 break-words">{job.company} &bull; {job.period}</div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed break-words">{job.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-7 md:py-20 pb-1 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.25] dark:opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(128,128,128,1) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-full border-l-[40px] border-dotted border-violet-500/25 dark:border-violet-500/10 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-6 text-center md:text-left w-full px-2 sm:px-0">
            <motion.div 
              initial={{ opacity: 0, x: -50 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: false, amount: 0.2 }}
              className="w-full"
            >
              <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,5vw,2.5rem)] font-bold mb-4 flex flex-wrap items-center justify-center md:justify-start gap-3 text-slate-900 dark:text-white break-words">
                <FolderGit2 className="text-violet-500 shrink-0 block w-10 h-10 sm:w-12 sm:h-12" /> Featured <span className="text-violet-600 dark:text-violet-400">Projects</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto md:mx-0 text-sm sm:text-lg break-words">Swipe through a selection of my recent work highlighting expertise in full-stack development.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }}
              className="flex items-center text-violet-500 gap-2 bg-violet-100/50 dark:bg-violet-500/10 px-4 py-2 rounded-full border border-violet-200 dark:border-violet-500/30"
            >
              <span className="text-sm font-semibold uppercase tracking-wider">Swipe</span> <MoveRight size={18} className="animate-pulse" />
            </motion.div>
          </div>
          
          <div 
            className="flex overflow-x-auto gap-6 sm:gap-8 pb-12 pt-4 snap-x snap-mandatory scrollbar-hide px-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {PROJECTS.map((project, index) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 150 }}
                key={project.id}
                whileHover={{ y: -12 }}
                className="w-[70vw] sm:w-[340px] snap-center bg-white dark:bg-slate-800 rounded-[1.5rem] sm:rounded-[2rem] border border-slate-200/50 dark:border-slate-700/50 overflow-hidden shadow-xl flex flex-col group flex-shrink-0"              
                >
                <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-700 relative overflow-hidden flex items-center justify-center">
                  {project.logoUrl ? (
                    <img 
                      src={project.logoUrl} 
                      alt={`${project.title} thumbnail`} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  ) : (
                    <div className="text-slate-400 font-medium text-sm z-10 px-4 text-center">
                      [ Thumbnail for {project.title} ]
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-violet-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
                <div className="p-6 sm:p-8 flex-grow flex flex-col relative bg-white dark:bg-slate-800">
                  <h3 className="font-['Space_Grotesk'] text-2xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors break-words">{project.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow leading-relaxed break-words">
                    {project.tagline}
                  </p>
                  <Link 
                    to={`/project/${project.id}`}
                    className="inline-flex items-center text-sm font-bold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 bg-violet-50 dark:bg-violet-500/10 px-4 py-2.5 rounded-xl w-fit"
                  >
                    View Details <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Resume Section */}
      <section id="education" className="py-6 md:py-18 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.3] dark:opacity-[0.12] bg-[linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:100%_40px]"
          style={{
            maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          }}
        />
        <div
          className="hidden sm:block absolute inset-y-0 sm:left-8 lg:left-16 w-[5px] border-x border-rose-500/50 dark:border-rose-400/20 pointer-events-none"
          style={{
            maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          }}
        />
        <div className="absolute top-1/2 -left-24 -translate-y-1/2 w-80 h-80 bg-rose-500/25 dark:bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* MOBILE ONLY HEADER */}
          <div className="md:hidden w-full mb-8 px-2 text-center">
            <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,5vw,2.5rem)] font-bold flex flex-wrap items-center justify-center gap-3 text-slate-900 dark:text-white break-words w-full">
              <GraduationCap className="text-rose-500 shrink-0 w-10 h-10" /> Academic <span className="text-rose-500 dark:text-rose-400">Journey</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center w-full min-w-0">
          
            {/* Transparent Lottie animation - Order 1 on Mobile */}
            <motion.div 
              initial={{ opacity: 0, x: -100, scale: 0.8 }} 
              whileInView={{ opacity: 1, x: 0, scale: 1 }} 
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.7, type: "spring" }}
              className="order-1 md:order-1 flex justify-center md:justify-start w-full min-w-0 overflow-visible"
            >
              <div className="w-full max-w-xl md:max-w-full h-80 sm:h-96 md:h-[31rem] lg:h-[34rem] flex items-center justify-center relative bg-transparent mx-auto md:mx-0">
                <Lottie 
                  src={Education} 
                  autoplay 
                  loop 
                  className="w-full h-full scale-125"
                />
              </div>
            </motion.div>
            
            {/* Core Content - Order 2 on Mobile */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="order-2 md:order-2 w-full min-w-0"
            >
              {/* DESKTOP ONLY HEADER */}
              <div className="hidden md:block mb-10">
                <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,5vw,2.5rem)] font-bold flex flex-wrap items-center justify-start text-left gap-3 text-slate-900 dark:text-white break-words w-full">
                  <GraduationCap className="text-rose-500 shrink-0 w-14 h-14" /> Academic <span className="text-rose-500 dark:text-rose-400">Journey</span>
                </h2>
              </div>
              
              {/* Timeline Container */}
              <div className="relative mt-2 md:mt-12 space-y-16 w-full max-w-full">
                
                {/* Animated Timeline Line - Dead-center at 12px (left-[11px] + w-0.5) */}
                <motion.div 
                  className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-rose-200 dark:bg-rose-900/50 z-0"
                  initial={{ height: 0 }}
                  whileInView={{ height: "100%" }}
                  viewport={{ once: false }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                >
                  <motion.div 
                    className="absolute top-0 w-full bg-rose-500"
                    initial={{ height: 0 }}
                    whileInView={{ height: "100%" }}
                    viewport={{ once: false }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />
                </motion.div>

                {[
                  {
                    degree: "B.Sc. Computer Applications",
                    school: "Ranchi University",
                    year: "2022-2025",
                    scoreLabel: "CGPA (Out of 10)",
                    score: "8.9",
                    logo: "/logo/RUlogo.png",
                    siteUrl: "https://ranchiuniversity.ac.in/"
                  },
                  {
                    degree: "Intermediate - 12th",
                    school: "B. D. Public School (CBSE)",
                    year: "2022",
                    scoreLabel: "PERCENTAGE (Out of 100)",
                    score: "89.6%",
                    logo: "/logo/BDPSlogo.jpg",
                    siteUrl: "https://bdpublicschool.org.in/about.aspx"
                  }
                ].map((edu, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ delay: i * 0.2, type: "spring", stiffness: 100 }}
                    key={i} 
                    className="relative pl-10 sm:pl-14 group z-10 w-full min-w-0 pr-1 sm:pr-0"
                  >
                    
                    {/* The Node Point */}
                    <div className="absolute left-[4px] top-14 w-4 h-4 rounded-full bg-rose-500 ring-4 ring-slate-50 dark:ring-slate-950 shadow-md group-hover:scale-125 transition-transform duration-300 z-20" />

                    {/* Education Card Body */}
                    <div className="bg-white/80 dark:bg-slate-800/90 backdrop-blur-md p-5 sm:p-8 pt-12 sm:pt-14 rounded-3xl border border-slate-200/60 dark:border-slate-700/50 shadow-sm group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1 relative">
                      
                      {/* Logo Container */}
                      <div className="absolute -top-8 sm:-top-10 left-6 sm:left-8 w-16 h-16 sm:w-20 sm:h-20 bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm rounded-[1.25rem] flex items-center justify-center z-30 group-hover:border-rose-400 group-hover:shadow-md transition-all duration-300 overflow-hidden">
                        <img 
                          src={edu.logo} 
                          alt={`${edu.school} Logo`} 
                          className="w-full h-full object-cover filter grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300" 
                        />
                      </div>

                      {/* Card Content Structure */}
                      <div className="flex flex-col gap-5 sm:gap-6 mt-1 sm:mt-0">
                        
                        <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-3 sm:gap-4 w-full min-w-0">
                          <div className="flex-1 min-w-0 pr-2">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-tight break-words group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                              {edu.degree}
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 font-medium mt-1 text-xs sm:text-sm truncate sm:whitespace-normal">
                              {edu.school} &bull; {edu.year}
                            </p>
                          </div>
                          <div className="bg-rose-50 dark:bg-rose-500/10 px-3.5 py-2 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl border border-rose-100 dark:border-rose-500/20 w-fit shrink-0">
                            <span className="text-[9px] sm:text-[10px] font-bold tracking-widest text-rose-500 block mb-0.5">{edu.scoreLabel}</span>
                            <span className="text-rose-600 dark:text-rose-400 font-extrabold text-sm sm:text-lg leading-none block">{edu.score}</span>
                          </div>
                        </div>

                        <div>
                          <a href={edu.siteUrl} target="_blank" rel="noreferrer" className="inline-flex items-center text-xs sm:text-sm font-bold text-rose-600 dark:text-rose-500 hover:text-rose-700 dark:hover:text-rose-400 bg-rose-50/80 dark:bg-rose-500/10 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl transition-colors border border-rose-100 dark:border-rose-500/20 hover:border-rose-200 dark:hover:border-rose-500/40 w-fit max-w-full">
                            Visit Institution Site <ExternalLink size={14} className="ml-1.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
                          </a>
                        </div>

                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>

              {/* Download Resume Button */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.4 }}
                className="mt-14"
              >
                <motion.a 
                  whileHover={{ scale: 1.03}}
                  whileTap={{ scale: 0.98 }}
                  href="/AsmitaKumariResume.pdf" 
                  download="AsmitaKumari_Resume.pdf"
                  className="group relative overflow-hidden inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 sm:px-8 py-3.5 sm:py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-base font-bold rounded-xl sm:rounded-2xl shadow-xl border border-transparent transition-all max-w-full text-center"
                >
                  <div className="absolute inset-0 w-0 bg-rose-500 transition-all duration-[300ms] ease-out group-hover:w-full"></div>
                  <Download size={20} className="relative z-10 group-hover:animate-bounce group-hover:text-white shrink-0" /> 
                  <span className="relative z-10 group-hover:text-white">Download My Resume</span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-8 md:py-20 pb-1 relative overflow-hidden">
        {/* Diagonal watermark lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.25] dark:opacity-[0.09] bg-[repeating-linear-gradient(-45deg,transparent,transparent_47px,#808080_47px,#808080_48px)]"
          style={{
            maskImage: "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
          }}
        />
        {/* Minimal embossed seal rings */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full border border-amber-600/40 dark:border-amber-400/20 flex items-center justify-center">
          <div className="w-60 h-60 rounded-full border border-dashed border-amber-600/50 dark:border-amber-400/25 flex items-center justify-center">
            <div className="w-40 h-40 rounded-full border border-amber-600/30 dark:border-amber-400/15" />
          </div>
        </div>
        {/* Soft ambient amber glow */}
        <div className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 bg-amber-500/25 dark:bg-amber-500/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, y: -30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: false, amount: 0.2 }}
            className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-6 text-center md:text-left w-full px-4 sm:px-0"
          >
            <div className="w-full">
              <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,5vw,2.5rem)] font-bold mb-4 flex flex-wrap items-center justify-center md:justify-start gap-3 text-slate-900 dark:text-white break-words w-full">
                <Award className="text-amber-500 shrink-0 w-10 h-10 sm:w-12 sm:h-12" /> Licenses & <span className="text-amber-600 dark:text-amber-500">Certifications</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto md:mx-0 text-sm sm:text-lg break-words">Continuous learning is my superpower. Here are some of my active professional certifications.</p>
            </div>
            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }}
              className="flex items-center text-amber-500 gap-2 bg-amber-50 dark:bg-amber-500/10 px-4 py-2 rounded-full border border-amber-200 dark:border-amber-500/30"
            >
              <span className="text-sm font-bold uppercase tracking-wider">Swipe</span> <MoveRight size={18} className="animate-pulse" />
            </motion.div>
          </motion.div>
          
          <div 
            className="flex overflow-x-auto gap-4 sm:gap-8 pb-8 pt-4 snap-x snap-mandatory scrollbar-hide px-4 sm:px-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {[
              { title: "Node.js - Master the Fundamentals", issuer: "Scaler", date: "", file: "Node.js Scaler Certificate.pdf" },
              { title: "Cyber Hygiene", issuer: "Meity", date: "", file: "Cyber Hygiene Certificate.pdf" },
              { title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional", issuer: "Oracle", date: "", file: "OCI Certificate.pdf" },
              { title: "Career Guidance Webinar", issuer: "SkillDunia", date: "", file: "Asmita_Kumari_SkillDunia_certificate.pdf" },
              { title: "Women & AI", issuer: "Dell", date: "", file: "AsmitaKumari_Women&AI_DELL.pdf" },
              { title: "Data Structures and Algorithms", issuer: "Accenture", date: "", file: "DSA Transcript Accenture.pdf" },
              { title: "Full Stack Web Development Internship", issuer: "GenzEducateWing", date: "", file: "Full Stack Internship GenzEducateWing 2 Months.pdf" },
              { title: "How To Get A Job", issuer: "UNICEF", date: "", file: "AsmitaKumariUNICEF_howtogetajob.pdf" },
              { title: "ChatGPT", issuer: "GreatLearning", date: "", file: "ChatGPT Certificate.pdf" },
              { title: "Front End Web Development Internship", issuer: "Coding Raja", date: "", file: "Coding Raja 1 m Internship Certificate.pdf" },
              { title: "Artificial Intelligence Fundamentals", issuer: "GreatLearning", date: "", file: "Artificial Intelligence Fundamentals GreatLearning Certificate.pdf" },
              { title: "Career Development Workshop & Recruitment Drive", issuer: "IREED", date: "", file: "IREED Career Workshop Certificate.png" },
              { title: "Data Visualization in PowerBI Certificate", issuer: "GreatLearning", date: "", file: "Data Visualization in PowerBI Certificate GreatLearning.pdf" },
              { title: "Data Structures", issuer: "GreatLearning", date: "", file: "DS Certificate.pdf" },
              { title: "TCS ION CareerEdge Young Proffessional", issuer: "TCS", date: "", file: "TCS ION CareerEdge Young Proffessional Certificate.pdf" },
              { title: "Excel for Beginners", issuer: "GreatLearning", date: "", file: "Excel for Beginners Certificate Great Learning.pdf" },
              { title: "Understanding SEO", issuer: "WhiteBoard Labs", date: "", file: "Understanding SEO certificate.pdf" },
              { title: "Introduction to Machine Learning", issuer: "GreatLearning", date: "", file: "Introduction to Machine Learning GreatLearning Certificate.pdf" },          
              { title: "Master Full Stack Development", issuer: "GreatLearning", date: "", file: "Master Full Stack Development Certificate.pdf" },              
              { title: "Python for Data Analysis", issuer: "GreatLearning", date: "", file: "Python for Data Analysis GreatLearning Certificate.pdf" },
              { title: "Web Development", issuer: "GreatLearning", date: "", file: "Web Dev in Hindi Certificate.pdf" },
            ].map((cert, i) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ delay: i * 0.1, type: "spring" }}
                whileHover={{ y: -10 }}
                key={i}
                className="w-[70vw] sm:w-[350px] snap-center bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl sm:rounded-3xl p-5 sm:p-8 border-2 border-slate-300/90 dark:border-slate-500/70 shadow-xl shadow-slate-900/15 dark:shadow-black/50 group hover:border-amber-500/80 dark:hover:border-amber-400/70 transition-all flex flex-col h-full relative overflow-hidden flex-shrink-0"
              >
                <div className="pointer-events-none absolute top-0 right-0 -mr-6 -mt-6 w-36 h-36 bg-amber-500/25 dark:bg-amber-500/20 rounded-full blur-2xl group-hover:bg-amber-500/40 dark:group-hover:bg-amber-500/35 transition-colors" />
                <Award className="text-amber-500 mb-6 shrink-0 w-10 h-10 sm:w-12 sm:h-12" />
                <h3 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold mb-3 text-slate-900 dark:text-white leading-tight break-words">{cert.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 font-semibold mb-1 break-words">{cert.issuer}</p>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 flex-grow">{cert.date}</p>
                
                <a 
                  href={`/cert/${cert.file}`}
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-bold rounded-xl hover:bg-amber-100 dark:hover:bg-amber-500/20 transition-colors border border-amber-200 dark:border-amber-500/30 text-center"
                >
                  View Credential <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="py-7 md:py-20 relative overflow-hidden border-y border-slate-200/50 dark:border-slate-800/50">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.2] dark:opacity-[0.12]"
          style={{
            backgroundImage: palettePattern,
            backgroundRepeat: "repeat",
            backgroundSize: "140px 140px",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: -30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: false, amount: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,5vw,2.5rem)] font-bold mb-4 flex flex-wrap items-center justify-center gap-3 text-slate-900 dark:text-white break-words px-2">
              <Wand2 className="text-rose-500 shrink-0 w-10 h-10 sm:w-12 sm:h-12" /> Outside of <span className="text-rose-600 dark:text-rose-400">Code</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg break-words">When I'm not building software, you can find me exploring my creative side.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto w-full px-4 sm:px-0">
            {[
              {
                title: "Drawing Heals",
                icon: Feather,
                color: "text-rose-500",
                bg: "bg-rose-100 dark:bg-rose-900/30",
                glow: "bg-rose-400/15 group-hover:bg-rose-400/25",
                shadow: "shadow-[0_12px_32px_-10px_rgba(244,63,94,0.22)] hover:shadow-[0_24px_48px_-12px_rgba(244,63,94,0.42)] dark:shadow-[0_12px_32px_-10px_rgba(244,63,94,0.25)] dark:hover:shadow-[0_24px_52px_-10px_rgba(251,113,133,0.45)] hover:border-rose-300/80 dark:hover:border-rose-500/50",
                placeholder: "Drawing",
                animation: Draw
              },
              {
                title: "Music Vibes",
                icon: Music,
                color: "text-sky-500",
                bg: "bg-sky-100 dark:bg-sky-900/30",
                glow: "bg-sky-400/15 group-hover:bg-sky-400/25",
                shadow: "shadow-[0_12px_32px_-10px_rgba(14,165,233,0.22)] hover:shadow-[0_24px_48px_-12px_rgba(14,165,233,0.42)] dark:shadow-[0_12px_32px_-10px_rgba(14,165,233,0.25)] dark:hover:shadow-[0_24px_52px_-10px_rgba(56,189,248,0.45)] hover:border-sky-300/80 dark:hover:border-sky-500/50",
                placeholder: "Music",
                animation: Musics
              },
              {
                title: "Nature Walks",
                icon: Leaf,
                color: "text-green-500",
                bg: "bg-green-100 dark:bg-green-900/30",
                glow: "bg-green-400/15 group-hover:bg-green-400/25",
                shadow: "shadow-[0_12px_32px_-10px_rgba(34,197,94,0.22)] hover:shadow-[0_24px_48px_-12px_rgba(34,197,94,0.42)] dark:shadow-[0_12px_32px_-10px_rgba(34,197,94,0.25)] dark:hover:shadow-[0_24px_52px_-10px_rgba(74,222,128,0.45)] hover:border-green-300/80 dark:hover:border-green-500/50",
                placeholder: "Nature",
                animation: Nature
              }
            ].map((hobby, i) => (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ delay: i * 0.2, type: "spring" }}
                whileHover={{ y: -10, scale: 1.02 }}
                key={i}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/60 dark:border-slate-700/60 bg-white/85 dark:bg-slate-800/85 backdrop-blur-md transition-all duration-300 mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:max-w-full ${hobby.shadow}`}
              >
                {/* Soft ambient spotlight behind artwork */}
                <div className={`pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-44 h-44 rounded-full blur-2xl transition-colors duration-300 ${hobby.glow}`} />

                {hobby.animation ? (
                  <div className="aspect-square sm:aspect-[4/3] flex items-center justify-center relative overflow-hidden bg-transparent p-4 pb-16 z-10">
                    <Lottie 
                      src={hobby.animation} 
                      autoplay 
                      loop 
                      className="w-full h-full scale-110"
                    />
                  </div>
                ) : (
                  <div className="aspect-square sm:aspect-[4/3] flex items-center justify-center relative overflow-hidden bg-transparent p-4 z-10">
                    <div className="absolute inset-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl group-hover:border-current transition-colors opacity-70" />
                    <div className="text-slate-400 text-sm font-medium z-10 text-center break-words">[ {hobby.placeholder} ]</div>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-white via-white/95 to-transparent dark:from-slate-900 dark:via-slate-900/95 z-30 pt-12">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl ${hobby.bg} shadow-sm group-hover:scale-110 transition-transform shrink-0`}>
                      <hobby.icon className={hobby.color} size={24} />
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold text-slate-900 dark:text-white break-words">{hobby.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Reviews Section */}
      <section id="reviews" className="py-7 md:py-20 relative overflow-hidden">
        <Toaster position="bottom-right" />
        
        {/* Soft tinted base wash (light mode only) */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-100/75 via-sky-50/40 to-violet-100/65 dark:from-transparent dark:via-transparent dark:to-transparent pointer-events-none"></div>

        {/* Bottom-left sky glow (boosted in light mode, unchanged in dark) */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-sky-500/35 via-sky-300/15 to-transparent dark:from-sky-500/10 dark:via-transparent dark:to-transparent pointer-events-none"></div>

        {/* Top-right soft violet glow (matches the avatar gradient) */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 bg-violet-400/25 dark:opacity-0 rounded-full blur-3xl"></div>

        {/* Minimal oversized quote marks using your loaded Playfair Display font */}
        <span aria-hidden="true" className="pointer-events-none select-none font-['Playfair_Display'] text-[14rem] sm:text-[18rem] leading-none text-sky-500/15 dark:text-sky-400/[0.06] absolute top-6 left-4 sm:left-12">“</span>
        <span aria-hidden="true" className="pointer-events-none select-none font-['Playfair_Display'] text-[14rem] sm:text-[18rem] leading-none text-violet-500/15 dark:text-sky-400/[0.05] absolute -bottom-12 right-4 sm:right-12">”</span>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
          
          <motion.div 
            initial={{ opacity: 0, y: -30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: false, amount: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="font-['Space_Grotesk'] text-[clamp(1.75rem,5vw,2.5rem)] font-bold mb-4 flex flex-wrap items-center justify-center gap-3 text-slate-900 dark:text-white break-words px-4">
              <MessageSquare className="text-sky-500 shrink-0 w-10 h-10 sm:w-12 sm:h-12" /> Client <span className="text-sky-600 dark:text-sky-400">Testimonials</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg break-words">Words from the field—trust is built on results. Discover the experiences of those I’ve had the privilege to work with.</p>
          </motion.div>

          {/* Live Firebase Reviews Queue */}
          <div className="flex overflow-x-auto gap-6 pb-6 pt-4 snap-x custom-scrollbar mb-20 px-2">
            {reviews.map((review, i) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ delay: i * 0.15, type: "spring" }}
                whileHover={{ y: -5 }}
                key={review.id}
                className="w-[85vw] sm:w-[400px] shrink-0 snap-center bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-6 rounded-[2rem] border border-slate-200/50 dark:border-slate-700/50 shadow-lg relative group flex flex-col"
              >
                <div>
                  <div className="flex justify-center gap-1.5 mb-6 text-amber-400 w-full">
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star key={index} size={22} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 italic mb-8 leading-relaxed text-sm sm:text-lg text-center break-normal">
                    "{review.text}"
                  </p>
                </div>
                
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="border-t border-slate-200/20 pt-2 mt-auto"
                >
                  <div className="flex items-center gap-3 cursor-pointer">
                    <div className="w-10 h-10 shrink-0 bg-gradient-to-tr from-sky-400 to-violet-500 rounded-full flex items-center justify-center font-['Playfair_Display'] font-bold text-white text-lg shadow-md border border-white/20">
                      {review.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-lg">
                        {review.name}
                      </h4>
                      <p className="text-base font-bold tracking-widest text-slate-500">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Leave a Review Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="max-w-3xl mx-auto relative group pb-8 mb-4"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 via-violet-500 to-rose-500 rounded-[2.5rem] blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white dark:bg-slate-900 p-6 sm:p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800">
              <div className="text-center mb-10">
                <h3 className="font-['Space_Grotesk'] text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-violet-500 inline-block break-words">Enjoyed working with me?</h3>
                <p className="text-slate-500 dark:text-slate-400 text-base mt-3 font-medium break-words">Leave a quick review to help others know about your experience.</p>
              </div>
              
              <form className="space-y-6" onSubmit={handleReviewSubmit}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-2">Your Name</label>
                    <input required type="text" value={newReview.name} onChange={(e) => setNewReview({...newReview, name: e.target.value})} placeholder="Kiran Yadav" className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sky-500 w-full transition-all text-slate-900 dark:text-white placeholder:text-slate-400" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-2">Your Role / Company</label>
                    <input required type="text" value={newReview.role} onChange={(e) => setNewReview({...newReview, role: e.target.value})} placeholder="CEO at E-Krisshak" className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sky-500 w-full transition-all text-slate-900 dark:text-white placeholder:text-slate-400" />
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 w-full">
                  <div className="flex flex-col items-center space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                      Rating
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button 
                          key={star} 
                          type="button" 
                          onClick={() => setReviewRating(star)} 
                          className="focus:outline-none transition-transform hover:scale-125"
                        >
                          <Star 
                            size={28} 
                            className={star <= reviewRating ? "text-amber-400 fill-amber-400" : "text-slate-300 dark:text-slate-600"} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-2 block">Your Review</label>
                  <textarea required rows={4} value={newReview.text} onChange={(e) => setNewReview({...newReview, text: e.target.value})} placeholder="Write a brief, awesome review..." className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-sky-500 w-full resize-none transition-all text-slate-900 dark:text-white placeholder:text-slate-400" />
                </div>
                
                <button type="submit" className="w-full bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-600 hover:to-violet-600 text-white font-bold text-lg p-5 rounded-2xl transition-all shadow-lg shadow-sky-500/25 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98]">
                  Submit Testimonial <Send size={20} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Attractive Divider */}
      <div className="w-full relative py-6 md:py-10 bg-slate-900 dark:bg-slate-950 flex items-center justify-center overflow-hidden">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-50" />
        <div className="absolute w-1/2 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-70 blur-[2px]" />
        <div className="bg-slate-900 dark:bg-slate-950 p-4 rounded-full relative z-10 border border-slate-800">
          <Sparkles className="text-violet-400" size={24} />
        </div>
      </div>

      {/* Contact Section - Warm Message + Photo Blob Grid */}
      <section id="contact" className="pb-6 md:py-20 bg-slate-900 dark:bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-violet-500 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* MOBILE ONLY HEADER */}
          <div className="lg:hidden w-full mb-8 text-center px-2">
            <h2 className="font-['Space_Grotesk'] text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4 flex flex-wrap items-center justify-center gap-3 text-white break-normal">
              <Mail className="text-violet-400 shrink-0 w-10 h-10" /> Let's <span className="text-violet-400">Connect</span>
            </h2>
            <div className="text-slate-300 text-sm">
              <p>Discuss a project or just want to say hi?</p>
              <span className="font-['Space_Grotesk'] text-[clamp(1.25rem,3.5vw,2.25rem)] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-orange-400 to-amber-400 inline-block mt-2 mb-4 drop-shadow-[0_0_15px_rgba(251,113,133,0.3)]">
                My Inbox is open for all.
              </span>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }} 
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }} 
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full"
          >
            {/* Left: Interesting Blob Photo Container - Order 1 on Mobile */}
            <div className="order-1 lg:order-1 flex justify-center lg:justify-start w-full">
              <div className="w-full max-w-[240px] sm:max-w-[320px] aspect-square relative group">
                
                {/* The dashed border */}
                <div className="absolute inset-[-12px] sm:inset-[-16px] border-4 border-dashed border-slate-600 rounded-full group-hover:border-violet-400 group-hover:rotate-12 transition-all duration-500 z-0 pointer-events-none" />
                <div 
                  className="w-full h-full bg-slate-800 shadow-2xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500 z-10 flex items-center justify-center"
                  style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }} 
                >
                  <span className="text-slate-500 font-bold text-xl sm:text-3xl tracking-wide absolute z-0 pointer-events-none">
                    Asmita
                  </span>
                  <img 
                    src="/AsmitaKumariPhoto.jpeg" 
                    alt="Asmita" 
                    className="w-full h-full object-cover relative z-10 text-transparent" 
                  />
                </div>
              </div>
            </div>

            {/* Right: Contact details - Order 2 on Mobile */}
            <div className="order-2 lg:order-2 w-full min-w-0">
              
              {/* DESKTOP ONLY HEADER */}
              <div className="hidden lg:block mb-8">
                <h2 className="font-['Space_Grotesk'] text-[clamp(2rem,5vw,3.5rem)] font-bold mb-6 flex flex-wrap items-center gap-3 text-white break-normal">
                  <Mail className="text-violet-400 shrink-0 w-12 h-12" /> Let's <span className="text-violet-400">Connect</span>
                </h2>
                <div className="text-slate-300 mb-8 text-lg sm:text-xl leading-relaxed break-words">
                  <p>Discuss a project or just want to say hi?</p>
                  <span className="font-['Space_Grotesk'] text-[clamp(1.25rem,3.5vw,2.25rem)] font-extrabold py-2 text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-orange-400 to-amber-400 inline-block mt-4 mb-2 drop-shadow-[0_0_15px_rgba(251,113,133,0.3)]">
                    My Inbox is open for all.
                  </span> 
                  <div className="flex items-center gap-2 mt-4 text-slate-400 text-base font-medium">
                    <MapPin size={18} className="text-violet-400 shrink-0" /> Currently based in Bihar, India. Available worldwide.
                  </div>
                </div>
              </div>

              {/* Mobile-only Location Pin (shown under the picture since title moved up) */}
              <div className="lg:hidden flex items-start justify-center gap-2 mb-6 text-slate-400 text-xs font-medium text-center px-4">
                <MapPin size={16} className="text-violet-400 shrink-0 mt-0.5" /> 
                <span className="break-normal">Currently based in Bihar, India. Available worldwide.</span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 sm:gap-6">
                {[
                  { icon: FaGithub, label: "GitHub", href: "https://github.com/asmitak1234", brandColor: "hover:bg-[#333333] hover:text-white hover:border-[#333333] hover:shadow-[#333333]/30" },
                  { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/asmita-kumari-217837303", brandColor: "hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] hover:shadow-[#0077b5]/30" },
                  { icon: Mail, label: "Email", href: "mailto:asmita2275@gmail.com", brandColor: "hover:bg-[#EA4335] hover:text-white hover:border-[#EA4335] hover:shadow-[#EA4335]/30" },
                  { icon: MapPin, label: "Location", href: "https://www.google.com/maps/place/Bihar,+India", brandColor: "hover:bg-[#34A853] hover:text-white hover:border-[#34A853] hover:shadow-[#34A853]/30" }
                ].map((item, i) => (
                  <motion.a 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.1 }}
                    transition={{ delay: i * 0.1, type: "spring" }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    key={item.label} 
                    href={item.href} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col items-center justify-center p-3.5 sm:p-6 bg-slate-800/80 backdrop-blur-sm rounded-xl sm:rounded-[2rem] border border-slate-700 transition-all duration-300 group shadow-xl ${item.brandColor}`}
                  >
                    <item.icon className="w-8 h-8 sm:w-8 sm:h-8 mb-2 sm:mb-4 text-slate-400 group-hover:text-white transition-colors duration-300 group-hover:scale-110 shrink-0" />
                    <span className="font-bold text-[10px] sm:text-sm tracking-wider sm:tracking-widest uppercase group-hover:text-white text-slate-300 transition-colors duration-300 break-normal text-center">{item.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Global CSS for Custom Scrollbar */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(128, 128, 128, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(139, 92, 246, 0.5); /* Violet-500 with opacity */
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(139, 92, 246, 0.8);
        }
        
        /* Ensure dark mode support */
        @media (prefers-color-scheme: dark) {
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.05);
          }
        }
        
        .scrollbar-hide::-webkit-scrollbar { 
          display: none; 
        }
      `}</style>
    </div>
  );
}
