import React from 'react'
import { motion } from 'framer-motion'

const skills = [
  { name: 'Adobe Premiere Pro', level: 90 },
  { name: 'DaVinci Resolve', level: 85 },
  { name: 'After Effects', level: 80 },
  { name: 'Color Grading', level: 88 },
  { name: 'Sound Design', level: 75 },
  { name: 'Motion Graphics', level: 72 },
]

export function Skills() {
  return (
    <section id="skills" className="skills-wrap" aria-label="Skills">
      <div className="container">
        <header className="section-header">
          <h2>Skills</h2>
          <p>Tools and capabilities I bring to every edit.</p>
        </header>
        <div className="skills-grid">
          {skills.map(s => (
            <div key={s.name} className="skill-card">
              <div className="skill-top">
                <span className="skill-name">{s.name}</span>
                <span className="skill-value">{s.level}%</span>
              </div>
              <div className="skill-bar">
                <motion.span className="skill-fill" initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: 0.7 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


