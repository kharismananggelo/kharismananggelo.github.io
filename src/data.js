import {
  FaLaravel, FaPhp, FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaGitAlt, FaCode,
} from 'react-icons/fa';
import { SiFlutter, SiDart, SiMysql, SiSqlite } from 'react-icons/si';

export const PROFILE = {
  name: 'Kharisman Anggelo',
  role: 'Full Stack Developer',
  github: 'https://github.com/kharismananggelo',
  email: 'khrsmn123@gmail.com',
  avatar:
    'https://avatars.githubusercontent.com/u/179964092?s=400&u=8fc619b72881005e287bc9affa6ef0fc84c6bd15&v=4',
};

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'tech', label: 'Tech' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const STATS = [
  { value: 10, suffix: '+', label: 'Projects' },
  { value: 6, suffix: '+', label: 'Tech Stacks' },
  { value: 4, suffix: '', label: 'Featured Apps' },
];

export const PROJECTS = [
  {
    id: 1,
    name: 'SIK Hang Nadim',
    description:
      'Web-based information system using Laravel & Flutter. Complete system with mobile and web interfaces.',
    tech: ['Laravel', 'Flutter', 'MySQL', 'REST API', 'Bootstrap'],
    github: 'https://github.com/kharismananggelo/SIK_hangnadim',
    color: '#FF2D20',
    icon: FaLaravel,
    type: 'Full Stack',
    platform: ['Web', 'Mobile'],
    features: ['Web Dashboard', 'Mobile App', 'Authentication', 'Data Management'],
  },
  {
    id: 2,
    name: 'Sidontaq',
    description:
      'Survey and data collection system built with Laravel PHP framework and MySQL database.',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    github: 'https://github.com/kharismananggelo/Sidontaq',
    color: '#8892BF',
    icon: FaPhp,
    type: 'Backend',
    platform: ['Web'],
    features: ['Survey System', 'CRUD Operations', 'User Management', 'Reports'],
  },
  {
    id: 3,
    name: 'Money Tracker App',
    description:
      'Mobile application for personal finance tracking built with Flutter and SQLite.',
    tech: ['Flutter', 'Dart', 'SQLite', 'Provider', 'REST API'],
    github: 'https://github.com/kharismananggelo/money_tracker',
    color: '#29B6F6',
    icon: SiFlutter,
    type: 'Mobile',
    platform: ['Mobile'],
    features: ['Expense Tracking', 'Budget Planning', 'Data Visualization', 'Offline Storage'],
  },
  {
    id: 4,
    name: 'BelaKoding Wiki App',
    description:
      'Wiki and knowledge-base application with user authentication and content management.',
    tech: ['Laravel', 'MySQL', 'Bootstrap', 'Authentication', 'CRUD'],
    github: 'https://github.com/kharismananggelo/BelaKoding-Wiki-App',
    color: '#F97316',
    icon: FaLaravel,
    type: 'Full Stack',
    platform: ['Web'],
    features: ['Wiki System', 'User Auth', 'Content Management', 'Search'],
  },
];

export const TECH = [
  { title: 'Mobile', blurb: 'Cross-platform apps from one codebase.', items: [
    { name: 'Flutter', icon: SiFlutter, color: '#42A5F5' },
    { name: 'Dart', icon: SiDart, color: '#00B4AB' },
  ] },
  { title: 'Frontend', blurb: 'Responsive, accessible interfaces.', items: [
    { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
    { name: 'CSS3', icon: FaCss3Alt, color: '#2D8CE0' },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
    { name: 'Bootstrap', icon: FaBootstrap, color: '#9B6DF0' },
  ] },
  { title: 'Backend', blurb: 'Clean APIs and server-side logic.', items: [
    { name: 'PHP', icon: FaPhp, color: '#8892BF' },
    { name: 'Laravel', icon: FaLaravel, color: '#FF2D20' },
  ] },
  { title: 'Database', blurb: 'Relational data, online and offline.', items: [
    { name: 'MySQL', icon: SiMysql, color: '#4F9BD1' },
    { name: 'SQLite', icon: SiSqlite, color: '#4DA3D9' },
  ] },
  { title: 'Tools', blurb: 'Everyday workflow.', items: [
    { name: 'Git', icon: FaGitAlt, color: '#F05032' },
    { name: 'VS Code', icon: FaCode, color: '#3AA0F3' },
  ] },
];
