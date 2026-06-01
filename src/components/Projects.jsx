const projects = [
  { title: 'E-Kart E-Commerce Website', icon: 'fa-shopping-cart', color: '#00d4c8',
    desc: 'Full-featured e-commerce platform with shopping cart, user authentication, and payment integration',
    tech: ['HTML', 'CSS', 'JavaScript'], github: 'https://github.com/prabhu686' },
  { title: 'Lost & Found Management System', icon: 'fa-search', color: '#2563eb',
    desc: 'Web-based system to manage lost and found items with user registration and item tracking',
    tech: ['Python', 'Django', 'MongoDB'], github: 'https://github.com/prabhu686' },
  { title: 'Internship Tracker', icon: 'fa-briefcase', color: '#00d4c8',
    desc: 'Java-based application to track internship applications, deadlines, and status updates',
    tech: ['Java', 'Spring Boot', 'MySQL'], github: 'https://github.com/prabhu686' },
  { title: 'Bank Management System', icon: 'fa-university', color: '#2563eb',
    desc: 'Console-based banking system with account management, transactions, and balance tracking',
    tech: ['C', 'File Handling', 'Data Structures'], github: 'https://github.com/prabhu686' },
  { title: 'Flight Reservation System', icon: 'fa-plane', color: '#00d4c8',
    desc: 'Java application for flight booking, seat selection, and passenger management',
    tech: ['Java', 'Swing GUI', 'File I/O'], github: 'https://github.com/prabhu686' },
  { title: 'Autonomous Drone Navigation', icon: 'fa-robot', color: '#2563eb',
    desc: 'AI/ML-based drone navigation system with obstacle detection and path planning',
    tech: ['Python', 'AI/ML', 'Computer Vision'], github: 'https://github.com/prabhu686' },
  { title: 'Disaster Management System', icon: 'fa-shield-alt', color: '#00d4c8',
    desc: 'Software engineering project for disaster response coordination and resource management',
    tech: ['Software Engineering', 'System Design', 'Database'], github: 'https://github.com/prabhu686' },
  { title: 'Digital Learning Platform for Nabha Students', icon: 'fa-graduation-cap', color: '#2563eb',
    desc: 'An interactive digital learning platform for Nabha students with courses, quizzes, and progress tracking',
    tech: ['React', 'Node.js', 'MongoDB'], github: 'https://github.com/prabhu686' },
  { title: 'AI Powered Grievance & Prioritization System', icon: 'fa-brain', color: '#00d4c8',
    desc: 'AI-driven system to automatically categorize, prioritize, and route grievances for faster resolution',
    tech: ['Python', 'AI/ML', 'NLP', 'React'], github: 'https://github.com/prabhu686' },
  { title: 'SkillForge - Resume Analyser & Builder', icon: 'fa-file-alt', color: '#2563eb',
    desc: 'AI-powered resume analyser and builder that helps users craft ATS-friendly resumes with smart suggestions',
    tech: ['React', 'Python', 'AI/ML', 'NLP'], github: 'https://github.com/prabhu686' },
]

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <div className="title-card">
            <div className="section-tag">Projects</div>
            <h2 className="section-title">My <span>Work</span></h2>
            <p className="section-desc">A collection of projects showcasing my skills across different technologies</p>
          </div>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div className="pcard" key={i}>
              <div className="pcard-banner" style={{ background: `linear-gradient(135deg, ${p.color}33, ${p.color}11)` }}>
                <i className={`fas ${p.icon}`} style={{ fontSize: '3rem', color: p.color }}></i>
              </div>
              <div className="pcard-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="pcard-tech">{p.tech.map(t => <span className="ptag" key={t}>{t}</span>)}</div>
                <div className="pcard-links">
                  <a href={p.github} target="_blank" rel="noreferrer" className="plink gh">
                    <i className="fab fa-github"></i> Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
