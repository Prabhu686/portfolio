import { useEffect, useRef } from 'react'

const categories = [
  { icon: 'fa-code', title: 'Programming',
    skills: [{ name: 'C', pct: 80 }, { name: 'C++', pct: 85 }, { name: 'Java', pct: 70 }, { name: 'Python', pct: 70 }, { name: 'JavaScript', pct: 60 }] },
  { icon: 'fa-globe', title: 'Web Technologies',
    skills: [{ name: 'HTML5', pct: 90 }, { name: 'CSS3', pct: 85 }, { name: 'JavaScript', pct: 60 }, { name: 'React', pct: 55 }] },
  { icon: 'fa-database', title: 'Databases',
    skills: [{ name: 'MySQL', pct: 70 }, { name: 'MongoDB', pct: 70 }, { name: 'PostgreSQL', pct: 65 }] },
  { icon: 'fa-tools', title: 'Tools & Others',
    tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'Data Structures', 'DAA'] },
]

export default function Skills() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting)
          e.target.querySelectorAll('.skill-fill').forEach(b => { b.style.width = b.dataset.pct + '%' })
      })
    }, { threshold: 0.2 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <div className="section-header">
          <div className="title-card">
            <div className="section-tag">Skills</div>
            <h2 className="section-title">My <span>Tech Stack</span></h2>
            <p className="section-desc">Technologies and tools I work with to bring ideas to life</p>
          </div>
        </div>
        <div className="skills-outer-box">
          <div className="skills-grid">
            {categories.map((cat, i) => (
              <div className="skill-box" key={i}>
                <div className="skill-box-header">
                  <div className="skill-box-icon"><i className={`fas ${cat.icon}`}></i></div>
                  <h3>{cat.title}</h3>
                </div>
                {cat.skills
                  ? cat.skills.map(s => (
                    <div className="skill-row" key={s.name}>
                      <div className="skill-row-top"><span>{s.name}</span><span className="pct">{s.pct}%</span></div>
                      <div className="skill-bar"><div className="skill-fill" data-pct={s.pct}></div></div>
                    </div>
                  ))
                  : <div className="tools-wrap">{cat.tools.map(t => <span className="tool-pill" key={t}>{t}</span>)}</div>
                }
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
