import { useState } from 'react'
import './App.css'
import profileImage from './assets/hero.png'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

function App() {
  const [activePage, setActivePage] = useState('home')
  const [selectedProject, setSelectedProject] = useState('Surplus Food Distribution System')
  const [selectedCertification, setSelectedCertification] = useState('Design and Implementation of Human Computer Interface')

  const skillGroups = [
    {
      title: 'Frontend',
      accent: 'react',
      highlight: 'Modern UI & interactive experiences',
      level: 92,
      skills: [
        { name: 'React', icon: '⚛️', level: 92 },
        { name: 'JavaScript', icon: 'JS', level: 90 },
        { name: 'HTML & CSS', icon: '🌐', level: 91 },
        { name: 'UI/UX Thinking', icon: '🎨', level: 88 },
        { name: 'Responsive Design', icon: '📱', level: 89 },
      ],
    },
    {
      title: 'Backend & Data',
      accent: 'node',
      highlight: 'Reliable logic and database-driven apps',
      level: 86,
      skills: [
        { name: 'Node.js', icon: '⬢', level: 84 },
        { name: 'Express.js', icon: '🚂', level: 82 },
        { name: 'Flask', icon: '🧪', level: 80 },
        { name: 'MongoDB', icon: '🍃', level: 83 },
        { name: 'Oracle SQL', icon: '🗄️', level: 81 },
      ],
    },
    {
      title: 'Core Programming',
      accent: 'code',
      highlight: 'Strong fundamentals and problem solving',
      level: 90,
      skills: [
        { name: 'C', icon: 'C', level: 85 },
        { name: 'Problem Solving', icon: '🧠', level: 92 },
        { name: 'System Thinking', icon: '🧩', level: 87 },
        { name: 'Debugging', icon: '🐞', level: 88 },
      ],
    },
  ]

  const socials = [
    { name: 'GitHub', url: 'https://www.github.com/Sam21302007' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sam-jeyaseelan-2k' },
    { name: 'Instagram', url: 'https://www.instagram.com/sam_jeyaseelan?igsh=ZnB4eXV0ZDU3aWVk' },
  ]

  const projects = [
    {
      title: 'Surplus Food Distribution System',
      image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=80',
      description: 'A hackathon-focused system designed to connect surplus food donors with communities in need.',
      summary: 'This project focuses on reducing waste through a smart, community-driven donation flow with clear user journeys and impact-oriented workflows.',
      highlights: ['Built a practical flow for donors, recipients, and admins.', 'Focused on real-world impact, usability, and a clean system structure.', 'Used a modern MERN-style stack to keep the experience accessible and scalable.'],
      techStack: 'React • Node.js • MongoDB',
      githubUrl: 'https://github.com/Sam21302007',
    },
    {
      title: 'DBMS Reservation System',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
      description: 'A reservation platform built around relational data design, business logic, and SQL-driven reporting.',
      summary: 'The system demonstrates strong database planning, with structured entities, query handling, and reliable booking workflows for everyday use cases.',
      highlights: ['Designed a relational model for reservations and users.', 'Implemented data handling and query logic through a Flask-based backend.', 'Emphasized consistency, clarity, and practical database design.'],
      techStack: 'Flask • Oracle SQL • Python',
      githubUrl: 'https://github.com/Sam21302007',
    },
    {
      title: 'Canteen Menu Management System',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
      description: 'A FlutterFlow-based app designed to simplify canteen menu browsing, updates, and daily food management.',
      summary: 'This project focuses on creating a clean, user-friendly experience for managing a canteen menu with smooth navigation and practical daily use.',
      highlights: ['Designed a modern app flow for browsing and managing menu items.', 'Focused on a polished UI and smooth interaction for everyday canteen use.', 'Built as a responsive, practical solution using FlutterFlow for fast and efficient app creation.'],
      techStack: 'FlutterFlow • UI/UX • App Design',
      githubUrl: 'https://github.com/Sam21302007',
    },
  ]

  const achievements = [
    'Participated in hackathons and developed practical solutions under pressure.',
    'Built full-stack prototypes that combine thoughtful UI with reliable backend logic.',
    'Focused on learning through real-world projects, teamwork, and hands-on implementation.',
  ]

  const certifications = [
    {
      title: 'Design and Implementation of Human Computer Interface',
      provider: 'NPTEL',
      year: '2025',
      detail: 'Completed a course focused on user-centered interface design, interaction principles, and human-computer interaction strategies.',
      certificateImage: '/certificates/hci.jpg',
    },
    {
      title: 'Introduction to IoT',
      provider: 'NPTEL',
      year: '2026',
      detail: 'Completed a foundational course on the Internet of Things, connected systems, sensors, and basic IoT architecture.',
      certificateImage: '/certificates/iot.jpg',
    },
    {
      title: 'Beginners Guide for Deep Learning: What is Deep Learning',
      provider: 'SimpleLearn',
      year: '2025',
      detail: 'Completed an introductory course covering the fundamentals of deep learning, neural networks, and core concepts.',
      certificateImage: '/certificates/deeplearning.jpg',
    },
    {
      title: 'Artificial Intelligence Beginner Guide: What is AI?',
      provider: 'SimpleLearn',
      year: '2025',
      detail: 'Completed a beginner-friendly course introducing the basics of artificial intelligence and its applications.',
      certificateImage: '/certificates/ai.jpg',
    },
    {
      title: 'Machine Learning for Beginners',
      provider: 'SimpleLearn',
      year: '2025',
      detail: 'Completed a foundational course covering machine learning concepts, workflows, and practical introductory ideas.',
      certificateImage: '/certificates/ml.jpg',
    },
  ]

  const internships = [
    {
      title: 'Front-End Developer Intern',
      company: 'Roriri Pvt Ltd',
      period: 'Dec 2025 - Jan 2026',
      location: 'Tirunelveli, Tamil Nadu',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
      highlights: [
        'Built and optimized interactive portfolio websites using React.',
        'Wrote responsive front-end code with modern HTML, CSS, and JavaScript.',
      ],
    },
    {
      title: 'MERN Stack Intern',
      company: 'Srishti Innovative',
      period: 'Jun 2026 - July 2026 ',
      location: 'Technopark, Kerala',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
      certificateImage: '/certificates/srishti-internship.png',
      highlights: [
        'Completed an intensive MERN stack internship focused on full-stack development.',
        'Gained practical exposure to connecting front-end interfaces with back-end logic.',
      ],
    },
  ]

  const activeProject = projects.find((project) => project.title === selectedProject) || projects[0]
  const activeCertification = certifications.find((item) => item.title === selectedCertification) || certifications[0]

  const handleEmailClick = (event) => {
    event.preventDefault()
    window.location.href = 'mailto:samjeyaseelan07@gmail.com?subject=Hello%20Sam&body=Hi%20Sam%2C%20I%20would%20love%20to%20connect%20with%20you.'
  }

  return (
    <div className="app-shell">
      <nav className="topbar">
        <div className="brand">SAM JEYASEELAN A</div>
        <div className="nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activePage === item.id ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setActivePage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="page-content">
        {activePage === 'home' && (
          <section className="page home-page fade-in">
            <div className="hero-card">
              <div className="hero-content">
                <div className="hero-text">
                  <p className="eyebrow">Hello, I’m</p>
                  <h1>SAM JEYASEELAN A</h1>
                  <h2>Third-Year CS Engineering Student & Full-Stack Developer</h2>
                  <p>
                    I build robust web applications, manage complex databases, and design system architectures that solve real-world problems.
                  </p>
                  <div className="actions">
                    <button type="button" onClick={() => setActivePage('projects')}>
                      View Projects
                    </button>
                    <button type="button" onClick={() => setActivePage('contact')}>
                      Contact Me
                    </button>
                    <a className="cv-btn" href="/Sam_Jeyaseelan_CV.pdf" download>
                      Download CV
                    </a>
                  </div>
                </div>

                <div className="profile-wrap" aria-label="Profile illustration">
                  <div className="profile-ring" />
                  <img
                    src="/profile.png"
                    alt="SAM JEYASEELAN A"
                    className="profile-avatar"
                    onError={(event) => {
                      event.currentTarget.src = profileImage
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="info-grid">
              <div className="info-card">
                <h3>What I Do</h3>
                <p>Build responsive web apps and craft clean, scalable solutions with a strong focus on usability and performance.</p>
              </div>
              <div className="info-card">
                <h3>Core Strength</h3>
                <p>Strong in frontend development, backend logic, and database systems, with a passion for practical problem solving.</p>
              </div>
            </div>
          </section>
        )}

        {activePage === 'about' && (
          <section className="page fade-in">
            <h2>About Me</h2>
            <div className="about-grid">
              <div>
                <p>
                  I am a third-year Computer Science engineering student who enjoys turning ideas into practical web applications.
                  My interests lie in full-stack development, database design, and engineering solutions that are both functional and user-friendly.
                </p>
                <p>
                  I am passionate about learning new technologies, solving real-world problems, and creating experiences that make a positive impact.
                </p>
              </div>
              <div className="about-card">
                <h3>Current Focus</h3>
                <p>I am currently strengthening my full-stack foundation, deepening my backend architecture skills, and creating more polished, user-centered interfaces.</p>
                <div className="achievement-list">
                  <h3>Learning Highlights</h3>
                  {achievements.map((item) => (
                    <p key={item}>• {item}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="internship-section">
              <div className="section-heading">
                <h3>Completed Internship Journey</h3>
                <p>My internship experience has helped me strengthen both product thinking and hands-on development skills.</p>
              </div>

              <div className="internship-timeline">
                {internships.map((item, index) => (
                  <div className="timeline-item" key={item.title}>
                    <div className="timeline-marker" aria-hidden="true">
                      <span>{index + 1}</span>
                    </div>
                    <article className="timeline-card">
                      <div className="timeline-image-wrap">
                        <img src={item.image} alt={item.company} className="timeline-image" />
                        <div className="timeline-image-blur" />
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-top">
                          <span className="timeline-role">{item.title}</span>
                          <span className="timeline-date">{item.period}</span>
                        </div>
                        <h4>{item.company}</h4>
                        <p className="timeline-location">{item.location}</p>
                        <ul>
                          {item.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                        <div className="internship-certificate-card">
                          <div>
                            <p className="cert-year">Certificate</p>
                            <h5>{item.company} Internship</h5>
                          </div>
                          <img src={item.certificateImage} alt={`${item.company} certificate`} className="internship-certificate-image" />
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activePage === 'skills' && (
          <section className="page fade-in">
            <div className="skills-hero">
              <div>
                <p className="eyebrow">Creative Toolkit</p>
                <h2>Skills</h2>
                <p className="section-intro">I enjoy building practical solutions across frontend, backend, and database work with a strong focus on clean experience and solid logic.</p>
              </div>
              <div className="skills-badge">Full-Stack • UI • Systems</div>
            </div>

            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article key={group.title} className={`skill-card ${group.accent}`}>
                  <div className="skill-card-top">
                    <span className={`skill-icon ${group.accent}`}>{group.accent === 'react' ? '⚛️' : group.accent === 'node' ? '⬢' : '💻'}</span>
                    <div>
                      <h3>{group.title}</h3>
                      <p className="skill-highlight">{group.highlight}</p>
                    </div>
                  </div>
                  <div className="skill-meter">
                    <div className="skill-meter-bar" style={{ width: `${group.level}%` }} />
                  </div>
                  <div className="chip-list">
                    {group.skills.map((skill) => (
                      <span key={skill.name} className="chip">
                        <span className="chip-icon">{skill.icon}</span>
                        {skill.name}
                        <span className="chip-level">{skill.level}%</span>
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="certifications-section">
              <div className="section-heading">
                <h3>Certifications & Courses</h3>
                <p>Select a course to view its completion certificate details and preview.</p>
              </div>

              <div className="certification-selector">
                {certifications.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    className={`cert-option ${selectedCertification === item.title ? 'is-active' : ''}`}
                    onClick={() => setSelectedCertification(item.title)}
                  >
                    <span className="cert-option-title">{item.title}</span>
                    <span className="cert-option-meta">{item.provider} • {item.year}</span>
                  </button>
                ))}
              </div>

              <div className="cert-preview-card">
                <div className="cert-preview-copy">
                  <p className="cert-year">{activeCertification.year}</p>
                  <h4>{activeCertification.title}</h4>
                  <p className="cert-provider">{activeCertification.provider}</p>
                  <p>{activeCertification.detail}</p>
                </div>
                <img src={activeCertification.certificateImage} alt={`${activeCertification.title} certificate`} className="cert-image" />
              </div>
            </div>
          </section>
        )}

        {activePage === 'projects' && (
          <section className="page fade-in">
            <h2>Selected Projects</h2>
            <p className="section-intro">Tap a project to focus on it. The selected card expands and the others gently dim to keep attention on the highlighted work.</p>

            <div className="project-spotlight card">
              <div className="project-spotlight-copy">
                <p className="eyebrow">Featured Project</p>
                <h3>{activeProject.title}</h3>
                <p className="project-summary">{activeProject.summary}</p>
                <ul className="project-highlights">
                  {activeProject.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="project-actions-row">
                  <span className="project-tech-pill">{activeProject.techStack}</span>
                  <a className="project-repo-link" href={activeProject.githubUrl} target="_blank" rel="noreferrer">
                    View GitHub Repo
                  </a>
                </div>
              </div>
              <img src={activeProject.image} alt={activeProject.title} className="project-spotlight-media" />
            </div>

            <div className="project-grid">
              {projects.map((project) => {
                const isSelected = project.title === selectedProject
                return (
                  <button
                    type="button"
                    key={project.title}
                    className={`card project-card ${isSelected ? 'is-selected' : ''} ${selectedProject && !isSelected ? 'is-blurred' : ''}`}
                    onClick={() => setSelectedProject(project.title)}
                  >
                    <img src={project.image} alt={project.title} className="project-image" />
                    <div className="project-content">
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <p className="project-tech-inline">{project.techStack}</p>
                      <span className="project-select-hint">{isSelected ? 'Selected' : 'Tap to focus'}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {activePage === 'contact' && (
          <section className="page contact-page fade-in">
            <h2>Let’s work together</h2>
            <p>Interested in collaborating or building something amazing? Reach out anytime.</p>
            <div className="contact-box">
              <a className="contact-email-btn" href="mailto:samjeyaseelan07@gmail.com?subject=Hello%20Sam&body=Hi%20Sam%2C%20I%20would%20love%20to%20connect%20with%20you." onClick={handleEmailClick}>
                Send Email
              </a>
              <a className="contact-email-link" href="mailto:samjeyaseelan07@gmail.com">samjeyaseelan07@gmail.com</a>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <p>© 2026 SAM JEYASEELAN A. Crafted with passion and code.</p>
        <div className="social-links">
          {socials.map((social) => (
            <a key={social.name} href={social.url} target="_blank" rel="noreferrer">
              {social.name}
            </a>
          ))}
        </div>
      </footer>
    </div>
  )
}

export default App