import {
  Code,
  Layers,
  Globe,
  FileCode,
  Cpu,
  Terminal,
  GitBranch,
  Settings,
  BookOpen,
  Sparkles,
  HelpCircle,
  Play,
  RotateCcw,
  Zap,
  BarChart2,
  Users
} from 'lucide-react';

export const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'Roadmaps', href: '#roadmaps' },
  { name: 'Topics', href: '#topics' },
  { name: 'Practice', href: '#practice' },
  { name: 'Interview Prep', href: '#interview' },
  { name: 'System Design', href: '#system-design' },
  { name: 'Resources', href: '#resources' },
  { name: 'About', href: '#about' }
];

export const stats = [
  { value: '100+', label: 'Topics Covered' },
  { value: '300+', label: 'Interview Questions' },
  { value: '150+', label: 'Coding Problems' },
  { value: '50+', label: 'Guided Projects' }
];

export const learningPaths = [
  {
    id: 'js',
    title: 'JavaScript',
    description: 'Deep dive into execution context, closures, event loop, promises, and functional programming.',
    icon: Code,
    color: 'from-[#f59e0b] to-[#d97706]',
    progress: 75,
    itemsCount: 24
  },
  {
    id: 'react',
    title: 'React',
    description: 'Master rendering lifecycle, hooks virtualization, state patterns, reconciliation, and fibers.',
    icon: Layers,
    color: 'from-[#06b6d4] to-[#0891b2]',
    progress: 40,
    itemsCount: 18
  },
  {
    id: 'html',
    title: 'HTML',
    description: 'Semantic structures, accessibility (a11y), SEO architecture, and storage models.',
    icon: Globe,
    color: 'from-[#ef4444] to-[#dc2626]',
    progress: 90,
    itemsCount: 8
  },
  {
    id: 'css',
    title: 'CSS',
    description: 'Flexbox, CSS Grid, custom layouts, transitions, tailwind foundations, and styling engines.',
    icon: FileCode,
    color: 'from-[#3b82f6] to-[#2563eb]',
    progress: 60,
    itemsCount: 15
  },
  {
    id: 'ts',
    title: 'TypeScript',
    description: 'Static typing, interfaces, generics, utility types, and strict configurations.',
    icon: Cpu,
    color: 'from-[#3178c6] to-[#1e40af]',
    progress: 25,
    itemsCount: 12
  },
  {
    id: 'next',
    title: 'Next.js',
    description: 'Server Components, SSR, SSG, routing optimizations, API routes, and deployment architectures.',
    icon: Terminal,
    color: 'from-[#222] to-[#111]',
    progress: 0,
    itemsCount: 14
  },
  {
    id: 'git',
    title: 'Git',
    description: 'Version control workflows, branching structures, rebasing, and merge resolutions.',
    icon: GitBranch,
    color: 'from-[#f05032] to-[#c53030]',
    progress: 50,
    itemsCount: 6
  },
  {
    id: 'browser',
    title: 'Browser',
    description: 'Critical rendering path, event propagation, web performance, and browser APIs.',
    icon: Settings,
    color: 'from-[#8b5cf6] to-[#7c3aed]',
    progress: 15,
    itemsCount: 10
  },
  {
    id: 'system-design',
    title: 'Frontend System Design',
    description: 'Scaling web apps, caching strategies, state management architectures, and microfrontends.',
    icon: BookOpen,
    color: 'from-[#ec4899] to-[#db2777]',
    progress: 10,
    itemsCount: 16
  },
  {
    id: 'machine-coding',
    title: 'Machine Coding',
    description: 'Build interactive real-world UI components with pure JS under strict timelines.',
    icon: Sparkles,
    color: 'from-[#10b981] to-[#059669]',
    progress: 0,
    itemsCount: 20
  },
  {
    id: 'dsa',
    title: 'DSA',
    description: 'Arrays, Trees, Graphs, sorting, searching, and algorithmic logic for frontend engineering.',
    icon: HelpCircle,
    color: 'from-[#f43f5e] to-[#e11d48]',
    progress: 5,
    itemsCount: 30
  }
];

export const features = [
  {
    title: 'Interactive Visualizations',
    description: 'Visualize closures, the call stack, event loop execution, and DOM manipulation step-by-step.',
    icon: BarChart2
  },
  {
    title: 'Real Interview Questions',
    description: 'Curated question banks from top-tier tech companies like Google, Netflix, and Vercel.',
    icon: HelpCircle
  },
  {
    title: 'AI Learning Assistant',
    description: 'Get instant, personalized feedback on code structures and architectural decisions.',
    icon: Sparkles
  },
  {
    title: 'Machine Coding Workspace',
    description: 'Write, debug, and test complex frontend interfaces directly in our browser playground.',
    icon: Play
  },
  {
    title: 'Flashcards',
    description: 'Retain complex specs, terminology, and API signatures with target spaced repetition.',
    icon: Layers
  },
  {
    title: 'Quizzes',
    description: 'Quick-fire tests designed to strengthen core concept retention and syntax validation.',
    icon: Zap
  },
  {
    title: 'Real-world Projects',
    description: 'Step-by-step guides to building state-of-the-art SaaS designs from scratch.',
    icon: Code
  },
  {
    title: 'Company-wise Preparation',
    description: 'Specialized interview roadmaps matching specific company expectations and rubrics.',
    icon: Users
  },
  {
    title: 'Interactive Roadmaps',
    description: 'Personalized pathways that dynamically adapt based on your knowledge gaps.',
    icon: GitBranch
  },
  {
    title: 'Revision Mode',
    description: 'A focused, distraction-free environment to review bookmarked definitions and notes.',
    icon: RotateCcw
  }
];

export const roadmapMilestones = [
  {
    stage: 'Beginner',
    title: 'Semantic Web & Interactivity',
    description: 'Build static structures using standard HTML/CSS. Transition into core JavaScript mechanics.',
    skills: ['HTML5 & Semantics', 'CSS Layouts (Grid/Flex)', 'Responsive Web Design', 'JS Syntax & DOM Basics']
  },
  {
    stage: 'Intermediate',
    title: 'Modern SPA Architectures',
    description: 'Step into single-page application setups using frameworks, focusing on modularity and state.',
    skills: ['React Foundations & Hooks', 'TypeScript Core', 'Build Tools & Package Managers', 'API Integrations & Routing']
  },
  {
    stage: 'Advanced',
    title: 'Performance & Architecture',
    description: 'Understand browser internals and scale systems for speed, reliability, and accessibility.',
    skills: ['Critical Rendering Path', 'State Management Engines', 'Testing & CI/CD Pipelines', 'Advanced CSS (Tailwind/Sass)']
  },
  {
    stage: 'Senior Engineer',
    title: 'Frontend Systems & Leadership',
    description: 'Architect cross-platform modular suites, lead microfrontend setups, and design codebases.',
    skills: ['System Design & Scaling', 'Micro-Frontends', 'Performance Profiling', 'Web Security & Webpack/Vite config']
  }
];

export const testimonials = [
  {
    quote: "The visual breakdowns of the event loop and closures helped me pass my Senior Engineer interviews at Netflix. Truly a masterpiece.",
    author: "Sarah Jenkins",
    role: "Senior Frontend Engineer",
    company: "Netflix",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
  },
  {
    quote: "Frontend Prep Hub fills the massive gap between basic React guides and large-scale architectural requirements. I recommend it to all my peers.",
    author: "Aris Thorne",
    role: "Lead UI Architect",
    company: "Vercel",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
  },
  {
    quote: "The machine coding preparation is invaluable. Building complete UI panels under timed pressure on this platform completely prepared me.",
    author: "Kenji Sato",
    role: "Software Engineer",
    company: "Stripe",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
  }
];
