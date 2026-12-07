export interface ProjectTech {
  name: string;
  iconUrl: string;
}

export interface Project {
  id: string;
  title: string;
  logoUrl?: string;
  thumbnailUrl?: string; 
  featureImageUrl?: string;  
  liveUrl?: string;
  githubUrl?: string;
  tagline: string;
  role: string;
  timeline: string;
  overview: string;
  details: string;
  techs: ProjectTech[];
}

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "E-Krisshak 2.0",
    logoUrl: "https://github.com/asmitak1234/E-Krisshak_2.0/blob/main/public/logo192.png?raw=true",
    featureImageUrl: "/logo/EKrisshak2.0.png", 
    liveUrl: "https://e-krisshak2.vercel.app/",         
    githubUrl: "https://github.com/asmitak1234/E-Krisshak_2.0",
    tagline: "A farmer-first digital ecosystem empowering Krisshaks, Bhooswamis, and agricultural communities with smarter, transparent collaboration.",
    role: "Full Stack Developer",
    timeline: "2 Months",
    overview: "E-Krisshak 2.0 is a full-stack farmer management platform built to bring dignity, clarity, and autonomy to everyday agricultural collaboration designed around real-world rural needs. It is crafted around a user-centered, information-rich UI and modular, interconnected pages. Designed for everyday agricultural workflows, it gives Krisshaks (farmers) and Bhooswamis (landowners) clear, area-based profile visibility with filters so they can discover nearby collaborators, coordinate appointments, bookmark favorite profiles, inspect previous and upcoming appointments, manage schedules, and track and handle payments trasparently—while District and State Admins facilitate support and governance through live notices.",
    details: "Built with a React.js, Bootstrap, and Framer Motion frontend (deployed on Vercel) connected to a Django REST Framework API (deployed on Render) secured with DRF Token Authentication and OTP verification. Backed by an Aiven-hosted MySQL database and Upstash Redis caching, the system supports four user tiers with role-based dashboards, WebSocket real-time announcements, Razorpay payment tracking, SendGrid email workflows, interactive calendars, peer ratings, and automated GitHub Actions jobs for sending calendar reminders overall providing dependable, human-centered experience.",
    techs: [
      { name: "React.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Django", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" },
      { name: "Python", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "MySQL (Aiven)", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "Bootstrap", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
      { 
        name: "Framer Motion", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cdefs%3E%3ClinearGradient id='fm' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23FF0055'/%3E%3Cstop offset='50%25' stop-color='%239900FF'/%3E%3Cstop offset='100%25' stop-color='%230099FF'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23fm)' d='M4 2h16v7h-8zm0 7h8l8 7H4zm0 7h8v6z'/%3E%3C/svg%3E" 
      },
      { name: "Redis (Upstash)", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" },
      { name: "GitHub Actions", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg" },
      { 
        name: "Razorpay", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%230C2451'/%3E%3Cpath fill='%233395FF' d='M14.5 4L8 14.5h4.2L10.5 20 17 9.5h-4.2z'/%3E%3C/svg%3E" 
      },
      { 
        name: "SendGrid", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%2399E1F4' d='M3 9h6v6H3zm6 6h6v6H9z'/%3E%3Cpath fill='%231A82E2' d='M9 3h6v6H9zm6 6h6v6h-6z'/%3E%3Cpath fill='%2300B3E3' d='M15 3h6v6h-6zM3 15h6v6H3z'/%3E%3Cpath fill='%23009DD9' d='M9 9h6v6H9z'/%3E%3C/svg%3E" 
      },
      { 
        name: "Render", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%23111827'/%3E%3Cpath fill='%23ffffff' d='M7 6h6.5a4.5 4.5 0 0 1 0 9H10v3H7V6zm3 3v3h3.5a1.5 1.5 0 0 0 0-3H10z'/%3E%3C/svg%3E" 
      },
      { 
        name: "Vercel", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='11' fill='%23000000'/%3E%3Cpath fill='%23ffffff' d='M12 6l6.5 11h-13z'/%3E%3C/svg%3E" 
      },
    ]
  },
  {
    id: "2",
    title: "LineUp",
    logoUrl: "/logo/LineUp logo.png",        
    featureImageUrl: "/logo/LineUp.png", 
    liveUrl: "https://lineup-nu.vercel.app/login",         
    githubUrl: "https://github.com/asmitak1234/Lineup-frontend",
    tagline: "A clean, multi-user task manager designed to keep daily priorities organized by status and completion.",
    role: "Full Stack Developer",
    timeline: "1 Month",
    overview: "LineUp is a full-stack task management application built to help everyday users organize their daily responsibilities without losing track of high-priority work. Users can create, edit, and manage tasks with structured details—including title, description, creation timestamp, and completion status—while tasks automatically sort by completion state for a clear, effortless and clutter-free daily workflow.",
    details: "Architected end-to-end with a responsive React.js frontend connected via Axios to a Django REST Framework API and MySQL database (via mysqlclient), LineUp supports full CRUD task operations alongside secure user registration, login, and logout flows. Form inputs feature structured validation and instant user alerts, while clean navigation across task views and authentication flows ensures a smooth, reliable experience on any device. On the backend, the application incorporates environment-variable credential protection, Gunicorn, and WhiteNoise, deployed on Vercel with AlwaysData cloud database hosting.",
    techs: [
      { name: "React.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Django", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" },
      { name: "Python", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "MySQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "Axios", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/axios/axios-plain.svg" },
      { 
        name: "AlwaysData", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%230284c7' d='M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3l6.5 3.6L12 11.5 5.5 7.9 12 4.3zM5 9.8l6 3.3v6.6l-6-3.3V9.8zm8 9.9v-6.6l6-3.3v6.6l-6 3.3z'/%3E%3C/svg%3E" 
      },
      { 
        name: "Gunicorn", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%23499848'/%3E%3Cpath fill='%23ffffff' d='M6 7h12v3H6zm0 4.5h12v3H6zm0 4.5h8v3H6z'/%3E%3C/svg%3E" 
      },
      { 
        name: "Vercel", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='11' fill='%23000000'/%3E%3Cpath fill='%23ffffff' d='M12 6l6.5 11h-13z'/%3E%3C/svg%3E" 
      },
    ]
  },
  {
    id: "3",
    title: "E-Krisshak",
    logoUrl: "/logo/E-Krisshak logo.png",         
    featureImageUrl: "/logo/E-Krisshak.png", 
    liveUrl: "https://e-krisshak-frontend.vercel.app/login",      
    githubUrl: "https://github.com/asmitak1234/E-Krisshak-Frontend",
    tagline: "A farmer availability management system connecting landowners across India with skilled farmers through detailed, searchable profiles.",
    role: "Full Stack Developer",
    timeline: "1 Month",
    overview: "E-Krisshak is a full-stack farmer availability and directory platform created to bridge the gap between landowners seeking reliable agricultural help and farmers looking for work across India. By storing structured personal, professional, and contact details in one secure place, it enables landowners to browse, evaluate, and select the right farmers tailored to their specific field requirements.",
    details: "Engineered end-to-end with a responsive React.js frontend connected via Axios to a Django REST API and MySQL database (via mysqlclient), the application supports full CRUD operations for adding, viewing, updating, and managing farmer records. It features secure user login and registration with real-time alert feedback, validated data-entry forms, and intuitive sidebar navigation across Home, List, and Manage views. On the backend, the platform incorporates environment-variable credential protection, Gunicorn, and WhiteNoise, deployed on Vercel with AlwaysData cloud database hosting.",
    techs: [
      { name: "React.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Django", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" },
      { name: "Python", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "MySQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "Axios", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/axios/axios-plain.svg" },
      { 
        name: "AlwaysData", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%230284c7' d='M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3l6.5 3.6L12 11.5 5.5 7.9 12 4.3zM5 9.8l6 3.3v6.6l-6-3.3V9.8zm8 9.9v-6.6l6-3.3v6.6l-6 3.3z'/%3E%3C/svg%3E" 
      },
      { 
        name: "Gunicorn", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%23499848'/%3E%3Cpath fill='%23ffffff' d='M6 7h12v3H6zm0 4.5h12v3H6zm0 4.5h8v3H6z'/%3E%3C/svg%3E" 
      },
      { 
        name: "Vercel", 
        iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='11' fill='%23000000'/%3E%3Cpath fill='%23ffffff' d='M12 6l6.5 11h-13z'/%3E%3C/svg%3E" 
      },
    ]
  },
  {
    id: "4",
    title: "EasyResumes",
    logoUrl: "/logo/EasyResumes logo.ico",         
    featureImageUrl: "/logo/EasyResumes.png", 
    liveUrl: "https://resume-builder-puce-beta.vercel.app/",         
    githubUrl: "https://github.com/asmitak1234/Coding-Raja-Technologies-Internships-Task1",       
    tagline: "A free, zero-signup resume builder that lets anyone craft and download polished, ATS-friendly resumes in a single click.",
    role: "Frontend Developer",
    timeline: "1 Month",
    overview: "EasyResumes is a fast, privacy-first resume builder web application created to make professional resume creation effortless and accessible to everyone. With zero login or registration barriers, users can select from four distinct, ATS-friendly template structures, enter their details alongside a profile photo, and generate a polished resume in moments.",
    details: "Built with React.js, the interface pairs a responsive, user-friendly layout with seamless light and dark mode switching for comfortable editing on any device. Users can customize their chosen structure and export or print their finished resumes smoothly in crisp PDF and full-color formats with a single click.",
    techs: [
      { name: "React.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "JavaScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "HTML5", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS3", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
    ]
  },
  {
    id: "5",
    title: "Musicana",
    logoUrl: "/logo/Musicana logo.ico",         
    featureImageUrl: "/logo/Musicana.png", 
    liveUrl: "https://music-player-beta-orcin.vercel.app/",        
    githubUrl: "https://github.com/asmitak1234/Coding-Raja-Technologies-Internships-Task2",       
    tagline: "An interactive, vibrant web music player featuring built-in Bollywood favorites, custom track uploads, and full playback controls.",
    role: "Frontend Developer",
    timeline: "1 Month",
    overview: "Musicana is an engaging browser-based music player designed to bring joy and seamless listening to everyday routines. Preloaded with five default Bollywood tracks and dynamic, multicolored backgrounds, it lets listeners enjoy instant playback or personalize their session by uploading their own audio files and custom album artwork into a live, expanding music library.",
    details: "Crafted with a responsive, visually expressive interface, the central song card displays album art, track name, and artist details alongside complete playback controls—including play/pause, next/previous navigation, shuffle, repeat, interactive duration scrubbing, and sound control. A dedicated Music Library lists all available songs, while an 'Add New Tracks' form lets users pick an audio file, album cover, track name, and artist to add new songs directly into the active playlist.",
    techs: [
      { name: "HTML5", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS3", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
      { name: "JavaScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
    ]
  },
{
    id: "6",
    title: "TextUtils",
    logoUrl: "/logo/TextUtils logo.png",   
    featureImageUrl: "/logo/TextUtils.png",
    liveUrl: "https://text-utils-vert.vercel.app/",         
    githubUrl: "https://github.com/asmitak1234/TextUtils",       
    tagline: "A fast, cross-browser text utility web app for instant formatting, whitespace cleanup, and real-time readability analysis.",
    role: "Frontend Developer",
    timeline: "1 Month",
    overview: "TextUtils is a free, lightweight text-editing and analysis web application built to streamline everyday writing across essays, blogs, social media posts, and documents. Compatible across all major browsers, it equips writers, students, and professionals with quick one-click text transformations alongside live word count, character count, and estimated reading-time statistics.",
    details: "Built with React.js, Bootstrap, JavaScript, HTML5, and CSS3, the interface features a responsive navigation bar with seamless light and dark mode switching, real-time success and alert banners, and an interactive text workspace. Users can convert text to uppercase or lowercase, strip extra spaces, copy or clear content in one click, inspect a live formatted preview, and explore an FAQ-driven About page.",
    techs: [
      { name: "React.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Bootstrap", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
      { name: "JavaScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "HTML5", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS3", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
    ]
  },
];