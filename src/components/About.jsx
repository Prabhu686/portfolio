export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <div className="title-card">
            <div className="section-tag">About Me</div>
            <h2 className="section-title">Who <span>I Am</span></h2>
          </div>
        </div>
        <div className="full-box">
          <div className="about-grid">
            <div>
              <div className="about-text">
                <p>I'm Prabhu D, a passionate Computer Science Engineering student at Sri Eshwar College of Engineering. As an aspiring Web Developer and Software Engineer, I'm dedicated to creating innovative digital solutions that make a real impact.</p>
                <p>My journey in technology began with a curiosity for problem-solving and has evolved into a deep passion for coding and development. I enjoy learning new technologies, building projects, and constantly challenging myself to grow.</p>
                <p>I'm actively seeking internship and entry-level opportunities where I can contribute my skills and begin my professional journey in the tech industry.</p>
              </div>
              <div className="about-highlights">
                <div className="highlight-item"><i className="fas fa-map-marker-alt"></i><span>Coimbatore, Tamil Nadu, India</span></div>
                <div className="highlight-item"><i className="fas fa-envelope"></i><span>prabhu.d2024cse@sece.ac.in</span></div>
                <div className="highlight-item"><i className="fas fa-phone"></i><span>+91 63385591720</span></div>
                <div className="highlight-item"><i className="fas fa-briefcase"></i><span>Open to Internships & Entry-Level Roles</span></div>
              </div>
            </div>
            <div>
              <div className="about-edu">
                <div className="edu-icon"><i className="fas fa-graduation-cap"></i></div>
                <h3>Sri Eshwar College of Engineering</h3>
                <h4>BE - Computer Science Engineering</h4>
                <p>Pursuing a Bachelor's degree in CSE with focus on software development, algorithms, and modern web technologies.</p>
                <span className="edu-badge">2024 – 2028</span>
              </div>
              <div className="about-stats-grid">
                <div className="astat"><h3>7+</h3><p>Projects</p></div>
                <div className="astat"><h3>10+</h3><p>Technologies</p></div>
                <div className="astat"><h3>2028</h3><p>Graduation</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
