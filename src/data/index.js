import { Github, ExternalLink, Code2, Server, Terminal, Database, Layout, Smartphone, Globe, Cpu } from 'lucide-react';

export const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A comprehensive dashboard for managing products, orders, and customers with real-time analytics.",
    tech: ["React", "Tailwind", "Recharts", "Node.js","JavaScript",],
    github: "#",
    live: "#",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    features: [
      "Real-time sales analytics",
      "Dark/Light mode toggle",
      "Role-based access control",
      "Inventory management system"
    ]
  },
  {
    title: "AI Chat Application",
    description: "Modern chat interface powered by OpenAI's GPT-4, featuring streaming responses and code highlighting.",
    tech: ["Next.js", "TypeScript", "OpenAI API", "Prisma"],
    github: "#",
    live: "#",
    thumbnail: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=2000&auto=format&fit=crop",
    features: [
      "Real-time streaming responses",
      "Code syntax highlighting",
      "Chat history persistence",
      "Voice input support"
    ]
  },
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
