import React from 'react'
import { motion, useAnimation, useMotionValue, useTransform } from 'framer-motion'
import { Reels } from './components/Reels.jsx'
import { Portfolio } from './components/Portfolio.jsx'
import { Clients } from './components/Clients.jsx'
import { Skills } from './components/Skills.jsx'
import { Testimonials } from './components/Testimonials.jsx'
import { LightboxProvider, useLightbox } from './components/Lightbox.jsx'
import { CompareProvider } from './components/CompareContext.jsx'

export default function App() {
  return (
    <LightboxProvider>
      <CompareProvider>
        <SiteLayout>
          <About />
          <Skills />
          <Portfolio />
          <Reels />
          <Testimonials />
          <Clients />
          <Contact />
          <Footer />
        </SiteLayout>
      </CompareProvider>
    </LightboxProvider>
  )
}

function SiteLayout({ children }) {
  return (
    <div>
      <Header />
      <main>{children}</main>
    </div>
  )
}

function Header() {
  const [open, setOpen] = React.useState(false)
  return (
    <header className="site-header">
      <div className="container nav-container">
        <a href="#" className="logo" aria-label="Home">VIN<span>EDIT</span></a>
        <nav className="site-nav" aria-label="Primary">
          <button className="nav-toggle" aria-expanded={open} aria-controls="primary-menu" onClick={() => setOpen(v => !v)}>
            <i className='bx bx-menu'></i>
          </button>
          <ul id="primary-menu" className={open ? 'nav-list open' : 'nav-list'}>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#work">Work</a></li>
            <li><a href="#clients">Clients</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const { open } = useLightbox()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useTransform(my, [-40, 40], [8, -8])
  const rotateY = useTransform(mx, [-40, 40], [-8, 8])
  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    mx.set(Math.max(-40, Math.min(40, x / 6)))
    my.set(Math.max(-40, Math.min(40, y / 6)))
  }
  return (
    <section className="hero" aria-label="Intro">
      <div className="container hero-inner">
        <motion.div className="hero-copy hero-emphasis" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="details-bar">
            <span className="pill">Vinay Byagari — Senior Video Editor</span>
            <span className="pill">Mumbai, IN</span>
            <a className="pill link" href="#contact">Available: Oct 2025</a>
            <a className="pill link" href="#clients">Client Channels</a>
          </div>
          <h1 className="display-name">Vinay Byagari</h1>
          <span className="name-underline" aria-hidden="true"></span>
          <p className="tagline">Senior Video Editor — Cinematic | Talking Head | Color Grading</p>
          <p>I craft cinematic stories, engaging talking heads, and filmic color for product, lifestyle, and tech brands.</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#work">View Portfolio</a>
            <a className="btn btn-secondary" href="#contact">Contact</a>
          </div>
          <ul className="badges" aria-label="Specialties">
            <li>Cinematic</li>
            <li>Talking Head</li>
            <li>Color Grading</li>
            <li>Short-form</li>
          </ul>
        </motion.div>
        <motion.div className="hero-media" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <motion.div className="portrait" style={{ rotateX, rotateY }} onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0) }}>
            <span className="ring" aria-hidden="true"></span>
            <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop" alt="Portrait of Vinay Byagari" />
            <button className="reel-fab" aria-label="Play Showreel" onClick={() => open('https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1')}>
              <i className='bx bx-play'></i>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about" aria-label="About">
      <div className="container about-inner">
        <motion.div className="about-media" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop" alt="Portrait of Vinay Byagari, video editor" />
        </motion.div>
        <motion.div className="about-copy" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
          <h1 className="display-name">Vinay Byagari</h1>
          <span className="name-underline" aria-hidden="true"></span>
          <p className="tagline">Senior Video Editor — Cinematic | Talking Head | Color Grading</p>
          <p>I help brands and creators tell clear, cinematic stories. From talking‑head retention to color‑driven mood, I focus on edits that feel effortless and perform across YouTube, socials, and campaigns.</p>
          <ul className="skills">
            <li>Premiere Pro</li>
            <li>DaVinci Resolve</li>
            <li>After Effects</li>
            <li>Audio sweetening</li>
            <li>Color pipelines</li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact" aria-label="Contact">
      <div className="container contact-inner">
        <header className="section-header">
          <h2>Let’s work together</h2>
          <p>Tell me about your project—typical response within 24 hours.</p>
        </header>
        <form className="contact-form" name="contact">
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required />
          </div>
          <div className="field" style={{ gridColumn: 'span 2' }}>
            <label htmlFor="message">Project details</label>
            <textarea id="message" name="message" rows={5} required />
          </div>
          <button className="btn btn-primary" type="submit">Send</button>
        </form>
        <ul className="socials" aria-label="Social links">
          <li><a href="#" aria-label="YouTube"><i className='bx bxl-youtube'></i></a></li>
          <li><a href="#" aria-label="Vimeo"><i className='bx bxl-vimeo'></i></a></li>
          <li><a href="#" aria-label="Instagram"><i className='bx bxl-instagram'></i></a></li>
          <li><a href="#" aria-label="Twitter"><i className='bx bxl-twitter'></i></a></li>
        </ul>
      </div>
    </section>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {year} Vin Edit — All rights reserved.</p>
      </div>
    </footer>
  )
}

// end


