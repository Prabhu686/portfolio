export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <div className="title-card">
            <div className="section-tag">Contact</div>
            <h2 className="section-title">Get In <span>Touch</span></h2>
          </div>
        </div>
        <div className="contact-wrapper">
          <h3>Contact Me</h3>
          <p>Let's connect! I'd love to hear from you.</p>
          <div className="contact-details">
            <div className="contact-detail">
              <i className="fas fa-envelope" style={{color:'#00d4c8'}}></i>
              <span>Email:</span>
              <a href="mailto:prabhu.d2024cse@sece.ac.in">prabhu.d2024cse@sece.ac.in</a>
            </div>
            <div className="contact-detail">
              <i className="fas fa-phone" style={{color:'#00d4c8'}}></i>
              <span>Phone:</span>
              <a href="tel:+916338559172" style={{color:'#00d4c8'}}>+91 63385 59172</a>
            </div>
          </div>
          <div className="contact-btns">
            <a href="https://www.linkedin.com/in/prabhu-d-cse-b4a80533b" target="_blank" rel="noreferrer" className="cbtn">
              <i className="fab fa-linkedin"></i> LinkedIn
            </a>
            <a href="https://github.com/prabhu686" target="_blank" rel="noreferrer" className="cbtn">
              <i className="fab fa-github"></i> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
