import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGithub, FaLinkedin, FaEnvelope, FaCode, 
  FaServer, FaDatabase, FaMobileAlt, FaGlobe,
  FaPhp, FaLaravel, FaHtml5, FaCss3Alt, 
  FaJs, FaBootstrap, FaGitAlt,
  FaArrowRight, FaStar, FaRocket, FaExternalLinkAlt,
  FaHeart, FaGraduationCap, FaProjectDiagram
} from 'react-icons/fa';
import { 
  SiFlutter, SiDart, SiMysql, SiSqlite, 
  SiVisualstudiocode, SiMicrosofta, 
  SiReact, SiTailwindcss
} from 'react-icons/si';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  // Set theme on mount
  useEffect(() => {
    document.body.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Mouse tracking for trailer effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Loading timeout
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll spy for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'tech', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Projects data
  const projects = [
    {
      id: 1,
      name: 'SIK Hang Nadim',
      description: 'Web-based information system using Laravel & Flutter. Complete system with mobile and web interfaces.',
      tech: ['Laravel', 'Flutter', 'MySQL', 'REST API', 'Bootstrap'],
      github: 'https://github.com/kharismananggelo/SIK_hangnadim',
      color: '#FF2D20',
      icon: <FaLaravel />,
      type: 'Full Stack',
      platform: ['🌐 Web', '📱 Mobile'],
      features: ['Web Dashboard', 'Mobile App', 'Authentication', 'Data Management']
    },
    {
      id: 2,
      name: 'Sidontaq',
      description: 'Survey and data collection system built with Laravel PHP framework and MySQL database.',
      tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
      github: 'https://github.com/kharismananggelo/Sidontaq',
      color: '#777BB4',
      icon: <FaPhp />,
      type: 'Backend',
      platform: ['🌐 Web'],
      features: ['Survey System', 'CRUD Operations', 'User Management', 'Reports']
    },
    {
      id: 3,
      name: 'Money Tracker App',
      description: 'Mobile application for personal finance tracking built with Flutter and SQLite.',
      tech: ['Flutter', 'Dart', 'SQLite', 'Provider', 'REST API'],
      github: 'https://github.com/kharismananggelo/money_tracker',
      color: '#02569B',
      icon: <SiFlutter />,
      type: 'Mobile',
      platform: ['📱 Mobile'],
      features: ['Expense Tracking', 'Budget Planning', 'Data Visualization', 'Offline Storage']
    },
    {
      id: 4,
      name: 'Task Management App',
      description: 'Task management application with user authentication and task tracking.',
      tech: ['Laravel', 'MySQL', 'Bootstrap', 'Authentication', 'CRUD'],
      github: 'https://github.com/kharismananggelo/BelaKoding-Wiki-App',
      color: '#EF3B2D',
      icon: <FaLaravel />,
      type: 'Full Stack',
      platform: ['🌐 Web'],
      features: ['Wiki System', 'User Auth', 'Content Management', 'Search']
    },
  ];

  // Tech Stack
  const techStack = {
    mobile: [
      { name: 'Flutter', level: 85, icon: <SiFlutter />, color: '#02569B' },
      { name: 'Dart', level: 80, icon: <SiDart />, color: '#00B4AB' },
    ],
    web: [
      { name: 'HTML5', level: 90, icon: <FaHtml5 />, color: '#E34F26' },
      { name: 'CSS3', level: 88, icon: <FaCss3Alt />, color: '#1572B6' },
      { name: 'JavaScript', level: 82, icon: <FaJs />, color: '#F7DF1E' },
      { name: 'Bootstrap', level: 85, icon: <FaBootstrap />, color: '#7952B3' },
    ],
    backend: [
      { name: 'PHP', level: 88, icon: <FaPhp />, color: '#777BB4' },
      { name: 'Laravel', level: 85, icon: <FaLaravel />, color: '#FF2D20' },
    ],
    database: [
      { name: 'MySQL', level: 87, icon: <SiMysql />, color: '#4479A1' },
      { name: 'SQLite', level: 80, icon: <SiSqlite />, color: '#003B57' },
    ],
    tools: [
      { name: 'Git', level: 90, icon: <FaGitAlt />, color: '#F05032' },
      { name: 'VS Code', level: 95, icon: <FaCode />, color: '#007ACC' },
    ]
  };

  return (
    <div className="app">
      {/* Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            className="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="loading-spinner"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.p
              style={{ marginTop: '1rem', color: 'var(--accent)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Loading Portfolio...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mouse Trailer */}
      <motion.div
        className="mouse-trailer"
        animate={{
          x: mousePosition.x - 15,
          y: mousePosition.y - 15
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />

      {/* Animated Background */}
      <div className="animated-bg">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="bg-particle"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.3, 0],
              scale: [0, 1, 0],
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              delay: Math.random() * 10
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <motion.nav 
        className="navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <div className="nav-container">
          <motion.div 
            className="logo"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="logo-text">K<span className="logo-accent">A</span></span>
            <div className="logo-dot"></div>
          </motion.div>
          
          <div className="nav-links">
            {['home', 'tech', 'projects', 'contact'].map((section) => (
              <motion.a
                key={section}
                href={`#${section}`}
                className={activeSection === section ? 'active' : ''}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveSection(section)}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </motion.a>
            ))}
            
            <motion.button
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              whileHover={{ scale: 1.1, rotate: 30 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle theme"
            >
              {darkMode ? '☀️' : '🌙'}
            </motion.button>
            
            <motion.a
              href="https://github.com/kharismananggelo"
              target="_blank"
              rel="noopener noreferrer"
              className="github-nav-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub /> GitHub
            </motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-container">
          <motion.div
            className="hero-grid-layout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Main Content Column */}
            <div className="hero-main-content">
              {/* Profile Image TOP */}
              <motion.div 
                className="profile-image-container"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              >
                <div className="profile-image-wrapper">
                  <img 
                    src="https://avatars.githubusercontent.com/u/179964092?s=400&u=8fc619b72881005e287bc9affa6ef0fc84c6bd15&v=4" 
                    alt="Kharisman Anggelo"
                    className="profile-image"
                  />
                </div>
              </motion.div>

              {/* Text Content */}
              <motion.div
                className="text-content-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <motion.h1 
                  className="content-title"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Hi, I'm <span className="gradient-text">Kharisman Anggelo</span>
                </motion.h1>
                
                <motion.p 
                  className="content-description"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  A passionate <strong>Full Stack Developer</strong> specializing in 
                  <strong> Flutter Mobile</strong> and <strong>Laravel Backend</strong>. 
                  I build scalable, efficient, and user-friendly applications with modern technologies.
                </motion.p>
              </motion.div>

              {/* Action Buttons */}
              <motion.div 
                className="action-content-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <div className="action-buttons-content">
                  <motion.a
                    href="#projects"
                    className="action-btn action-btn-primary"
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaProjectDiagram /> View Projects
                  </motion.a>
                  
                  <motion.a
                    href="https://github.com/kharismananggelo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-btn action-btn-secondary"
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaGithub /> GitHub Profile
                  </motion.a>
                  
                  <motion.a
                    href="#contact"
                    className="action-btn action-btn-accent"
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaEnvelope /> Contact Me
                  </motion.a>
                </div>
              </motion.div>

              {/* Stats Grid */}
              <motion.div 
                className="stats-content-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                <div className="stats-content-grid">
                  <motion.div 
                    className="stat-content-item"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="stat-content-number">10+</div>
                    <div className="stat-content-label">Projects</div>
                  </motion.div>
                  
                  <motion.div 
                    className="stat-content-item"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="stat-content-number">6+</div>
                    <div className="stat-content-label">Tech Stacks</div>
                  </motion.div>
                  
                  <motion.div 
                    className="stat-content-item"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="stat-content-number">Full Stack</div>
                    <div className="stat-content-label">Developer</div>
                  </motion.div>
                  
                  <motion.div 
                    className="stat-content-item"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="stat-content-number">Student</div>
                    <div className="stat-content-label">Informatics</div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Floating Projects Column */}
            <div className="hero-right-floating">
              <motion.div 
                className="floating-projects-container"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                {projects.slice(0, 3).map((project, index) => (
                  <motion.div
                    key={project.id}
                    className="floating-project-card"
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ 
                      scale: 1, 
                      rotate: 0,
                      y: [0, -15, 0]
                    }}
                    transition={{
                      duration: 0.5,
                      delay: 0.4 + index * 0.2,
                      y: {
                        duration: 3 + index,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut"
                      }
                    }}
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: 3,
                      zIndex: 10,
                      transition: { duration: 0.3 }
                    }}
                    style={{ 
                      background: `linear-gradient(135deg, ${project.color}15, ${project.color}30)`,
                      border: `2px solid ${project.color}40`,
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <div className="floating-project-icon" style={{ color: project.color }}>
                      {project.icon}
                    </div>
                    <div className="floating-project-name">{project.name}</div>
                    <div className="floating-project-type">{project.type}</div>
                    <div className="mobile-project-indicator">
                      {project.id === 1 && "🌐 Mobile & Web"}
                      {project.id === 3 && "💰 Finance App"}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech" className="section">
        <div className="section-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <h2 className="section-title">Tech Stack</h2>
            <p className="section-subtitle">Technologies I work with</p>
          </motion.div>

          {/* Mobile Development */}
          <motion.div
            className="tech-category"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="tech-category-title">
              <FaMobileAlt /> Mobile Development
            </h3>
            <div className="skills-grid">
              {techStack.mobile.map((skill, index) => (
                <TechSkillCard key={index} skill={skill} index={index} />
              ))}
            </div>
          </motion.div>

          {/* Web Development */}
          <motion.div
            className="tech-category"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="tech-category-title">
              <FaGlobe /> Web Development
            </h3>
            <div className="skills-grid">
              {techStack.web.map((skill, index) => (
                <TechSkillCard key={index} skill={skill} index={index} />
              ))}
            </div>
          </motion.div>

          {/* Backend & Database */}
          <div className="tech-columns">
            <motion.div
              className="tech-category"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="tech-category-title">
                <FaServer /> Backend
              </h3>
              <div className="skills-grid">
                {techStack.backend.map((skill, index) => (
                  <TechSkillCard key={index} skill={skill} index={index} />
                ))}
              </div>
            </motion.div>

            <motion.div
              className="tech-category"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="tech-category-title">
                <FaDatabase /> Database
              </h3>
              <div className="skills-grid">
                {techStack.database.map((skill, index) => (
                  <TechSkillCard key={index} skill={skill} index={index} />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Tools */}
          <motion.div
            className="tech-category"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="tech-category-title">
              <FaCode /> Tools & Others
            </h3>
            <div className="skills-grid">
              {techStack.tools.map((skill, index) => (
                <TechSkillCard key={index} skill={skill} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects-section">
        <div className="section-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">From my GitHub repository</p>
          </motion.div>
          
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100 
                }}
                whileHover={{ 
                  y: -15,
                  transition: { duration: 0.3 }
                }}
              >
                <div 
                  className="project-header"
                  style={{ 
                    background: `linear-gradient(135deg, ${project.color}20, ${project.color}40)`
                  }}
                >
                  <div className="project-icon" style={{ color: project.color }}>
                    {project.icon}
                  </div>
                  <motion.div
                    className="project-badge"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.3 }}
                  >
                    <span className="project-type">{project.type}</span>
                  </motion.div>
                </div>
                
                <div className="project-content">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  
                  <div className="project-platforms">
                    {project.platform.map((plat, idx) => (
                      <span key={idx} className="platform-tag">{plat}</span>
                    ))}
                  </div>
                  
                  <div className="project-tech">
                    {project.tech.map((tech, techIndex) => (
                      <motion.span 
                        key={techIndex}
                        className="tech-tag"
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + techIndex * 0.05 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                  
                  <div className="project-features">
                    {project.features.slice(0, 3).map((feature, featureIndex) => (
                      <span key={featureIndex} className="feature-badge">
                        ✓ {feature}
                      </span>
                    ))}
                  </div>
                  
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaGithub /> View on GitHub
                    <FaExternalLinkAlt />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="cta-section">
        <motion.div
          className="cta-container"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="cta-content">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Ready to Build Something Amazing?
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              I'm always open to discussing new projects, creative ideas, or opportunities.
              Check out my GitHub for more projects and contributions.
            </motion.p>
            
            <motion.div 
              className="cta-buttons"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <motion.a
                href="https://github.com/kharismananggelo"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub /> Explore GitHub
              </motion.a>
              
              <motion.a
                href="mailto:khrsmn123@gmail.com"
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaEnvelope /> Contact Me
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Built with <FaHeart style={{ color: '#ff6b6b', margin: '0 0.3rem' }} /> 
            using React & Framer Motion
          </motion.p>
          <p style={{ marginTop: '1rem', opacity: 0.7 }}>
            © {new Date().getFullYear()} Kharisman Anggelo - Informatics Student
          </p>
          <div style={{ marginTop: '2rem', fontSize: '0.8rem', opacity: 0.5 }}>
            Specializing in Flutter Mobile, Laravel Backend, and Web Development
          </div>
        </div>
      </footer>
    </div>
  );
}

// Component untuk Tech Skill Card
function TechSkillCard({ skill, index }) {
  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ 
        y: -5,
        transition: { duration: 0.2 }
      }}
      style={{ borderLeft: `4px solid ${skill.color}` }}
    >
      <div className="skill-icon" style={{ color: skill.color }}>
        {skill.icon}
      </div>
      <div className="skill-info">
        <h3>{skill.name}</h3>
        <div className="skill-bar">
          <motion.div 
            className="skill-progress"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + 0.3, duration: 1 }}
            style={{ background: skill.color }}
          />
        </div>
        <span className="skill-level">{skill.level}%</span>
      </div>
    </motion.div>
  );
}

export default App;