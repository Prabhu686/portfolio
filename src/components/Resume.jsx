export default function Resume() {
  return (
    <section id="resume" className="resume">
      <div className="container">
        <div className="resume-box">
          <div className="section-tag">Resume</div>
          <h2 className="section-title">My <span>Resume</span></h2>
          <p className="section-desc">Download or view my resume to know more about my experience and skills</p>
          <div className="resume-divider"></div>
          <div className="resume-icon">
            <i className="fas fa-file-pdf"></i>
          </div>
          <h3 className="resume-name">Prabhu D - Resume</h3>
          <p className="resume-sub">Computer Science Engineering Student | Web Developer | Software Engineer</p>
          <div className="resume-btns">
            <a href="https://drive.google.com/file/d/14EczE8iDtMyALFWupjIJ_jKmy6QmnlfH/view?usp=sharing"
              target="_blank" rel="noreferrer" className="cbtn">
              <i className="fas fa-eye"></i> View Resume
            </a>
            <a href="https://drive.google.com/uc?export=download&id=14EczE8iDtMyALFWupjIJ_jKmy6QmnlfH"
              target="_blank" rel="noreferrer" className="cbtn cbtn-outline">
              <i className="fas fa-download"></i> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
