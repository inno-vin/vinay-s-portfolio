import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLightbox } from './Lightbox.jsx'
import { CompareSlider } from './CompareContext.jsx'

const items = [
  { id: 'cin-1', category: 'cinematic', title: 'Cinematic Montage', desc: 'Fast-paced sequence focused on rhythm and motion.', thumb: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1400&auto=format&fit=crop', src: 'https://player.vimeo.com/video/76979871?autoplay=1' },
  { id: 'talk-1', category: 'talking-head', title: 'Talking Head: Product Review', desc: 'Clean cuts, captions, and punch-ins for retention.', thumb: 'https://images.unsplash.com/photo-1603575449153-33cd4b6f94c1?q=80&w=1400&auto=format&fit=crop', src: 'https://www.youtube.com/embed/ysz5S6PUM-U?autoplay=1' },
  { id: 'grade-1', category: 'color-grading', title: 'Color Grading: Mood & Tone', desc: 'Before/after comparison using filmic contrast and teal-orange balance.', compare: { before: 'https://images.unsplash.com/photo-1500051638674-ff996a0ec29e?q=80&w=1400&auto=format&fit=crop', after: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop' } },
  { id: 'cin-2', category: 'cinematic', title: 'Cityscapes', desc: 'Timelapses, transitions, and ambient pacing.', thumb: 'https://images.unsplash.com/photo-1494475673543-6a6a27143b22?q=80&w=1400&auto=format&fit=crop', src: 'https://www.youtube.com/embed/oHg5SJYRHA0?autoplay=1' },
  { id: 'other-1', category: 'other', title: 'Short-form Compilation', desc: 'Snappy cuts for reels and shorts.', thumb: 'https://images.unsplash.com/photo-1511485977113-f34c92461ad9?q=80&w=1400&auto=format&fit=crop', src: 'https://cdn.videvo.net/videvo_files/video/free/2013-08/large_watermarked/hd0733_preview.mp4' },
]

const filters = [
  { key: 'all', label: 'All' },
  { key: 'cinematic', label: 'Cinematic' },
  { key: 'talking-head', label: 'Talking Head' },
  { key: 'color-grading', label: 'Color Grading' },
  { key: 'other', label: 'Other' },
]

export function Work() {
  const [filter, setFilter] = React.useState('all')
  const visible = items.filter(i => filter === 'all' || i.category === filter)
  const { open } = useLightbox()

  return (
    <section id="work" className="work" aria-label="Portfolio">
      <div className="container">
        <header className="section-header">
          <h2>Selected Work</h2>
          <p>Filter by category to explore different styles.</p>
          <div className="filters" role="tablist" aria-label="Work filters">
            {filters.map(f => (
              <button key={f.key} className={filter === f.key ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter(f.key)} role="tab" aria-selected={filter === f.key}>{f.label}</button>
            ))}
          </div>
        </header>

        <div className="grid">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => (
              <motion.article layout key={item.id} className="card" data-category={item.category} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.35 }}>
                {item.compare ? (
                  <CompareSlider beforeSrc={item.compare.before} afterSrc={item.compare.after} />
                ) : (
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.99 }} className="card-media" onClick={() => open(item.src)} aria-label={`Play ${item.title}`}>
                    <img src={item.thumb} alt={`${item.title} thumbnail`} />
                    <span className="play-icon">▶</span>
                  </motion.button>
                )}
                <div className="card-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}


