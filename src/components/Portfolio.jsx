import React from 'react'
import { motion } from 'framer-motion'
import { useLightbox } from './Lightbox.jsx'
import { CompareSlider } from './CompareContext.jsx'

const portfolio = {
  cinematic: [
    { id: 'cin-1', title: 'Automotive Spec', desc: 'Rhythm-driven cuts and sound design.', thumb: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1600&auto=format&fit=crop', src: 'https://player.vimeo.com/video/76979871?autoplay=1' },
    { id: 'cin-2', title: 'Cityscapes', desc: 'Ambient pacing, timelapses, transitions.', thumb: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1600&auto=format&fit=crop', src: 'https://www.youtube.com/embed/oHg5SJYRHA0?autoplay=1' },
  ],
  talking: [
    { id: 'talk-1', title: 'Founder Interview', desc: 'Punch-ins, captions, and retention beats.', thumb: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1600&auto=format&fit=crop', src: 'https://www.youtube.com/embed/ysz5S6PUM-U?autoplay=1' },
    { id: 'talk-2', title: 'Product Review', desc: 'Clean pacing and UI overlays.', thumb: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?q=80&w=1600&auto=format&fit=crop', src: 'https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1' },
  ],
  grading: [
    { id: 'grade-1', title: 'Moody Outdoors', desc: 'Teal/Orange balance and filmic contrast.', compare: { before: 'https://images.unsplash.com/photo-1500051638674-ff996a0ec29e?q=80&w=1600&auto=format&fit=crop', after: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop' } },
    { id: 'grade-2', title: 'Skin Tones', desc: 'Natural tones with subtle highlight rolloff.', compare: { before: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1600&auto=format&fit=crop', after: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1600&auto=format&fit=crop' } },
  ],
  other: [
    { id: 'oth-1', title: 'Shorts Compilation', desc: 'Fast cuts for social deliverables.', thumb: 'https://images.unsplash.com/photo-1526178618720-6a3a0fd7af3d?q=80&w=1600&auto=format&fit=crop', src: 'https://cdn.videvo.net/videvo_files/video/free/2013-08/large_watermarked/hd0733_preview.mp4' },
  ],
}

const sectionVariants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }

export function Portfolio() {
  return (
    <section id="work" className="portfolio" aria-label="Portfolio">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title">Featured Work</h2>
          <p className="section-subtitle">Cinematic sequences, talking heads, color grading, and more.</p>
        </header>

        <Category title="Cinematic" items={portfolio.cinematic} />
        <Category title="Talking Head" items={portfolio.talking} />
        <Category title="Color Grading" items={portfolio.grading} isGrading />
        <Category title="Other" items={portfolio.other} />
      </div>
    </section>
  )
}

function Category({ title, items, isGrading }) {
  return (
    <motion.section className="category" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={sectionVariants} transition={{ duration: 0.5 }}>
      <div className="category-header">
        <h3>{title}</h3>
        <div className="rule" />
      </div>
      <div className="grid">
        {items.map((item) => (
          <Card key={item.id} item={item} isGrading={isGrading} />
        ))}
      </div>
    </motion.section>
  )
}

function Card({ item, isGrading }) {
  const { open } = useLightbox()
  return (
    <motion.article className="card pro" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }}>
      {isGrading && item.compare ? (
        <CompareSlider beforeSrc={item.compare.before} afterSrc={item.compare.after} />
      ) : (
        <button className="card-media" onClick={() => open(item.src)} aria-label={`Play ${item.title}`}>
          <img src={item.thumb} alt={`${item.title} thumbnail`} />
          <span className="play-icon">▶</span>
        </button>
      )}
      <div className="card-body">
        <div className="card-title-row">
          <h3>{item.title}</h3>
          <span className="chip">{isGrading ? 'Grading' : 'Edit'}</span>
        </div>
        <p>{item.desc}</p>
      </div>
    </motion.article>
  )
}


