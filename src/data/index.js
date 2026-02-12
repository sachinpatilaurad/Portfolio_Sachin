import { Github, ExternalLink, Code2, Server, Terminal, Database, Layout, Smartphone, Globe, Cpu } from 'lucide-react';
import BhagvadGita from '../assets/BhagvadGita.png';
import FixOurCity from '../assets/FixOurCity.png';

export const projects = [
  {
    title: "Fix Our City",
    description: "A community-focused platform for reporting and resolving civic issues, enhancing urban maintenance through citizen engagement.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/sachinpatilaurad/FixOurCity",
    live: "https://fix-our-city.vercel.app/",
    thumbnail: FixOurCity,
    features: [
      "Real-time issue reporting",
      "Geolocation tagging",
      "Status tracking dashboard",
      "Image upload support"
    ]
  },
  {
    title: "Bhagavad Gita AI",
    description: "An AI-powered spiritual guide that provides contextual wisdom from the Bhagavad Gita using advanced natural language processing.",
    tech: ["React", "Tailwind CSS", "Google Cloud", "Node.js"],
    github: "https://github.com/sachinpatilaurad/bhagavad-gita",
    live: "https://bhagavad-gita-plum.vercel.app/",
    thumbnail: BhagvadGita,
    features: [
      "AI-driven spiritual guidance",
      "Verse-specific explanations",
      "Multi-language support",
      "Daily wisdom notifications"
    ]
  },
  /*
  {
    title: "Task Management SaaS",
    description: "Collaborative task management tool with drag-and-drop boards and team workspaces.",
    tech: ["React", "Redux", "Firebase", "DND Kit"],
    github: "#",
    live: "#",
    thumbnail: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2072&auto=format&fit=crop",
    features: [
      "Drag and drop Kanban boards",
      "Real-time team collaboration",
      "File attachments and comments",
      "Automated email notifications"
    ]
  },
  {
    title: "Crypto Portfolio Tracker",
    description: "Track cryptocurrency prices and portfolio value in real-time with detailed charts.",
    tech: ["Vue.js", "CoinGecko API", "Chart.js"],
    github: "#",
    live: "#",
    thumbnail: "https://images.unsplash.com/photo-1621504450168-b8c6816c3b77?q=80&w=2000&auto=format&fit=crop",
    features: [
      "Live price updates",
      "Portfolio value visualization",
      "Price alert notifications",
      "Multi-currency support"
    ]
  }
  */
];

export const skills = {
  languages: [
    { name: "Java", level: 90, icon: Code2 },
    { name: "JavaScript", level: 85, icon: Code2 },
    { name: "HTML/CSS", level: 95, icon: Layout },
    { name: "SQL", level: 80, icon: Database },
  ],
  frameworks: [
    { name: "MySQL", level: 85, icon: Database },
    { name: "React.js", level: 90, icon: Code2 },
    { name: "Node.js", level: 80, icon: Server },
    { name: "Git", level: 85, icon: Terminal },
    { name: "REST API", level: 85, icon: Globe },
  ],
  coursework: [
    { name: "DSA", level: 90, icon: Cpu },
    { name: "OOP", level: 90, icon: Code2 },
    { name: "DBMS", level: 85, icon: Database },
    { name: "Operating Systems", level: 80, icon: Server },
    { name: "Computer Networks", level: 80, icon: Globe },
  ],
  tools: [
    { name: "VS Code", level: 95, icon: Code2 },
    { name: "GitHub", level: 90, icon: Github },
    { name: "Postman", level: 85, icon: Globe },
  ]
};

export const education = [
  {
    id: 1,
    institution: "Atria Institute of Technology",
    degree: "Bachelor of Engineering in omputer Science",
    period: "2022 - 2026",
    location: "Bengaluru, India",
    score: "CGPA: 7.71"
  },
  {
    id: 2,
    institution: "Iqra Pu College",
    degree: "Pre-University",
    period: "2020",
    location: "Aurad, India",
    score: "Percentage: 79%"
  }
];

