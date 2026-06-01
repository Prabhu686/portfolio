import { useState, useEffect } from 'react'
import profileImg from '../assets/profile.jpg.png'

const roles = ['Web Developer', 'Software Engineer', 'CSE Student', 'Problem Solver']

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIdx]
    let t
    if (!deleting && displayed.length < current.length)
      t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    else if (!deleting && displayed.length === current.length)
      t = setTimeout(() => setDeleting(true), 1800)
    else if (deleting && displayed.length > 0)
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    else { setDeleting(false); setRoleIdx((roleIdx + 1) % roles.length) }
    return () => clearTimeout(t)
  }, [displayed, deleting, roleIdx])

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="full-box">
          <div className="hero-grid">
            <div className="hero-text">
              <div className="hero-tag"><span></span> Available for Opportunities</div>
              <h1>Hi, I'm <br /><span className="name">Prabhu D</span></h1>
              <p className="hero-role">
                I'm a <span>{displayed}<span style={{borderRight:'2px solid #00d4c8',marginLeft:'1px',animation:'blink 1s infinite'}}>|</span></span>
              </p>
              <p className="hero-desc">
                Passionate Computer Science Engineering student at Sri Eshwar College of Engineering.
                Dedicated to creating innovative digital solutions and building impactful web applications.
              </p>
              <div className="hero-btns">
                <button className="btn-primary" onClick={() => go('projects')}><i className="fas fa-rocket"></i> View My Work</button>
                <button className="btn-outline" onClick={() => go('contact')}><i className="fas fa-paper-plane"></i> Get In Touch</button>
              </div>
            </div>
            <div className="hero-right">
              <div className="avatar-big"><img src={profileImg} alt="Prabhu D" /></div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </section>
  )
}
