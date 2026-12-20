import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { Moon, Sun, Sparkles, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../utils/cn";
import { useEffect, useState } from "react";

const NAV_LINKS = ["ABOUT", "SKILLS", "EXPERIENCE", "PROJECTS", "EDUCATION", "REVIEWS", "CONTACT"];

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#eff6f6] dark:bg-slate-950"
    >
      <div className="relative mb-6 flex items-center justify-center">
        {/* Soft ambient aura blooming behind the logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: [0, 0.9, 0.65], scale: [0.7, 1.15, 1.05] }}
          transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-violet-500/35 via-teal-400/25 to-rose-400/25 blur-2xl"
        />

        {/* Frosted logo frame with slow-mo reveal + shine sweep */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-white/80 dark:border-violet-400/25 p-5 shadow-[0_20px_50px_-15px_rgba(124,58,237,0.28)] dark:shadow-[0_20px_55px_-15px_rgba(139,92,246,0.38)]"
        >
          {/* Slow-motion left-to-right reveal */}
          <motion.img
            src="/favicon.svg"
            alt="Asmita logo"
            draggable={false}
            initial={{ clipPath: "inset(0% 100% 0% 0%)", opacity: 0.2, scale: 0.96 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-20 sm:h-24 w-auto max-w-[220px] object-contain"
          />

          {/* Diagonal shiny sweep */}
          <motion.div
            initial={{ x: "-160%", opacity: 0 }}
            animate={{ x: "220%", opacity: [0, 1, 1, 0] }}
            transition={{ delay: 1.45, duration: 1.35, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/85 dark:via-white/45 to-transparent"
          />
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="overflow-hidden h-12"
      >
        <motion.h1 
          animate={{ y: [40, 0, 0, -40] }}
          transition={{ duration: 3, times: [0, 0.2, 0.8, 1], ease: "anticipate" }}
          className="font-['Space_Grotesk'] text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          Asmita<span className="text-violet-600 dark:text-violet-400">.</span>
        </motion.h1>
      </motion.div>
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: "200px" }}
        transition={{ delay: 0.8, duration: 2, ease: "easeInOut" }}
        className="h-1 bg-gradient-to-r from-violet-600 to-teal-400 rounded-full mt-4"
      />
    </motion.div>
  );
}

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="fixed top-0 z-50 w-full backdrop-blur-xl bg-[#e4efef]/85 dark:bg-slate-900/80 border-b border-teal-900/15 dark:border-slate-700/60 shadow-[0_4px_20px_-6px_rgba(13,148,136,0.12)] dark:shadow-[0_4px_24px_-6px_rgba(0,0,0,0.55)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand - Always Visible */}
          <Link to="/" className="flex items-center gap-3 group z-50">
            <motion.div
              whileHover={{ scale: 1.06, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="relative overflow-hidden bg-white/75 dark:bg-violet-900/30 border border-slate-200/80 dark:border-violet-400/20 p-1.5 rounded-xl shadow-sm group-hover:shadow-md group-hover:shadow-violet-500/20 transition-shadow duration-300"
            >
              <img
                src="/favicon.svg"
                alt="Asmita logo"
                draggable={false}
                className="relative z-10 h-8 w-auto max-w-[120px] object-contain"
              />
              {/* Subtle shine glide on hover */}
              <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 -skew-x-12 -translate-x-[180%] group-hover:translate-x-[260%] transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/80 dark:via-white/40 to-transparent" />
            </motion.div>
            <span className="font-['Space_Grotesk'] font-bold text-2xl tracking-tight text-slate-900 dark:text-white">
              Asmita<span className="text-violet-600 dark:text-violet-400">.</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`/#${item.toLowerCase()}`}
                onClick={(e) => handleScroll(e, item.toLowerCase())}
                className="relative text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors duration-200 group py-2 tracking-wide"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-violet-600 dark:bg-violet-400 transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 z-50">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={cn(
                "relative flex items-center justify-between w-16 h-8 rounded-full p-1 transition-all duration-500 hover:scale-105 shadow-inner border border-transparent",
                theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-sky-100 border-sky-200"
              )}
              aria-label="Toggle Theme"
            >
              <Sun className="text-amber-500 w-4 h-4 z-10 ml-0.5" />
              <Moon className="text-sky-300 w-4 h-4 z-10 mr-0.5" />
              <motion.div
                layout
                className="absolute bg-white dark:bg-slate-950 rounded-full w-6 h-6 shadow-md z-20 flex items-center justify-center"
                initial={false}
                animate={{
                  left: theme === "dark" ? "calc(100% - 28px)" : "4px",
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                 <Sparkles className="w-3 h-3 text-violet-500 opacity-50" />
              </motion.div>
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="lg:hidden fixed inset-0 top-20 bg-[#eff6f6]/95 dark:bg-slate-950/95 backdrop-blur-xl z-40 overflow-y-auto"
          >
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] gap-8 p-8">
              {NAV_LINKS.map((item, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={item}
                  href={`/#${item.toLowerCase()}`}
                  onClick={(e) => handleScroll(e, item.toLowerCase())}
                  className="font-['Space_Grotesk'] text-3xl font-bold text-slate-800 dark:text-slate-100 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="relative bg-slate-900 dark:bg-slate-950 pt-12 pb-8 md:pt-20 md:pb-12 overflow-hidden border-t border-slate-800">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[40rem] h-40 bg-violet-600/20 blur-[100px] pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 flex flex-col items-center gap-10 z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
           <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-white mb-4">
             Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-rose-400">extraordinary.</span>
           </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm font-bold text-slate-400 tracking-wide">
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`/#${item.toLowerCase()}`}
              onClick={(e) => handleScroll(e, item.toLowerCase())}
              className="hover:text-white transition-all hover:-translate-y-1"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-4"></div>

        {/* Enhanced Footer Signature */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 bg-slate-800/50 backdrop-blur-sm px-8 py-4 rounded-full border border-slate-700 shadow-xl"
        >
          <span className="text-slate-300 font-bold tracking-wider uppercase text-sm">Crafted with</span>
          <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }} className="text-rose-500 text-xl drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]">
            ❤️
          </motion.span>
          <span className="text-slate-300 font-bold tracking-wider uppercase text-sm">by</span>
          <span className="font-['Space_Grotesk'] text-violet-400 font-bold text-lg">Asmita</span>
        </motion.div>
      </div>
    </footer>
  );
}

export function Layout() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div className={cn("min-h-screen flex flex-col bg-[#eff6f6] dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300 scroll-smooth selection:bg-violet-500/30", isLoading ? "hidden" : "flex")}>
        <Navbar />
        <main className="flex-grow pt-20">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
