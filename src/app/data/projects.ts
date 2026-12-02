export const PROJECTS = [
  {
    id: "1",
    title: "E-Commerce Platform",
    logoUrl: "/your-logo-file.png",
    tagline: "A highly scalable digital storefront built for performance and conversion.",
    role: "Lead Full Stack Developer",
    timeline: "4 Months",
    overview: "This project completely overhauled an aging legacy system. By migrating to a modern React and Node.js architecture, we achieved a 40% reduction in page load times and a 15% increase in conversion rates. The platform includes a custom cart, real-time inventory tracking, and seamless Stripe integration.",
    details: "I architected the database using PostgreSQL and managed the state with Redux Toolkit. Docker was utilized to ensure parity between development and production environments.",
    techs: [
      { name: "React", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Node.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Tailwind", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "PostgreSQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
    ]
  },
  {
    id: "2",
    title: "AI Content Generator",
    logoUrl: "/your-logo-file.png",
    tagline: "An intuitive SaaS dashboard for AI-powered copywriting.",
    role: "Frontend Engineer",
    timeline: "2 Months",
    overview: "Built an interactive dashboard allowing users to prompt an LLM and receive formatted blog posts, social media captions, and ad copy. The UI was heavily focused on a smooth, desktop-like experience entirely in the browser.",
    details: "Focused heavily on API streaming to show the user the text generating in real-time. Implemented complex state management to handle document history and user credits.",
    techs: [
      { name: "React", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "TypeScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
      { name: "Tailwind", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    ]
  },
  {
    id: "3",
    title: "EventSphere Ticketing",
    logoUrl: "/your-logo-file.png",
    tagline: "A comprehensive event management and ticketing solution with integrated payments.",
    role: "Full Stack Developer",
    timeline: "3 Months",
    overview: "Developed a robust platform tailored for event organizers to create, manage, and sell tickets. The system handles high-concurrency ticket sales during peak launch windows and provides real-time analytics on attendee demographics and revenue generation.",
    details: "Integrated Razorpay for seamless, secure payment processing in multiple currencies. Automated transactional emails and ticket confirmations were handled via SendGrid. The backend is deployed on Render for reliable scaling, backed by a managed MySQL database hosted on Aiven.",
    techs: [
      { name: "MySQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "Bootstrap", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
      { name: "Razorpay", iconUrl: "https://cdn.simpleicons.org/razorpay/3395FF" },
      { name: "SendGrid", iconUrl: "https://cdn.simpleicons.org/sendgrid/1A82E2" },
      { name: "Render", iconUrl: "https://cdn.simpleicons.org/render/46E3B7" },
      { name: "Aiven", iconUrl: "https://cdn.simpleicons.org/aiven/FF3333" },
    ]
  },
  {
    id: "4",
    title: "CollabConnect Workspace",
    logoUrl: "/your-logo-file.png",
    tagline: "A real-time team collaboration hub featuring instant messaging and file sharing.",
    role: "Backend Engineer",
    timeline: "2.5 Months",
    overview: "Built a high-performance chat application tailored for remote engineering teams. Features include instant messaging, read receipts, online presence indicators, and seamless webhook integrations to track team updates within channels.",
    details: "Leveraged Upstash Redis for handling real-time WebSocket connections and message caching, significantly reducing database load. The frontend is fully optimized and deployed on Vercel for edge-network speeds, with source control and CI/CD pipelines managed strictly through GitHub.",
    techs: [
      { name: "React", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Upstash", iconUrl: "https://cdn.simpleicons.org/upstash/00E9A3" },
      { name: "GitHub", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
      { name: "Vercel", iconUrl: "https://cdn.simpleicons.org/vercel/000000" },
    ]
  },
  {
    id: "5",
    title: "CreatorMetrics Dashboard",
    logoUrl: "/your-logo-file.png",
    tagline: "An analytics aggregator that consolidates metrics across multiple social platforms.",
    role: "Full Stack Engineer",
    timeline: "6 Weeks",
    overview: "Designed an analytics dashboard that pulls data from various APIs to give content creators a unified view of their performance. The UI provides interactive charts, historical data comparisons, and automated weekly email reports.",
    details: "The primary Node.js microservice is hosted on Railway for quick, continuous deployments, while historical user data storage utilizes Alwaysdata's flexible hosting environment. Custom Bootstrap CSS was used to create a clean, responsive layout across all mobile devices.",
    techs: [
      { name: "Node.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Bootstrap", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
      { name: "Railway", iconUrl: "https://cdn.simpleicons.org/railway/0B0D0E" },
      { name: "Alwaysdata", iconUrl: "https://cdn.simpleicons.org/alwaysdata/818285" },
    ]
  }
];