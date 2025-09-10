import React from 'react'
import { motion } from 'framer-motion'
import { useLightbox } from './Lightbox.jsx'

const reels = [
  { id: 'r1', title: 'Automotive Spec', src: 'https://player.vimeo.com/video/76979871?autoplay=1', thumb: 'https://images.unsplash.com/photo-1510951361376-3f2562576f8b?q=80&w=1400&auto=format&fit=crop' },
  { id: 'r2', title: 'Travel Reel', src: 'https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1', thumb: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400&auto=format&fit=crop' },
  { id: 'r3', title: 'Lifestyle Fashion', src: 'https://www.youtube.com/embed/ysz5S6PUM-U?autoplay=1', thumb: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop' },
  { id: 'r4', title: 'Product Ad', src: 'https://player.vimeo.com/video/357274789?autoplay=1', thumb: 'https://images.unsplash.com/photo-1520975922260-9012b47a2b66?q=80&w=1400&auto=format&fit=crop' },
]

export function Reels() {
  const { open } = useLightbox()
  return (
    <section className="reels" aria-label="Featured Reels">
      <div className="container">
        <header className="section-header">
          <h2>Featured Reels</h2>
          <p>High-impact cuts, sound design, and color shaping.</p>
        </header>
      </div>
      <motion.div className="reels-track" initial={{ x: 0 }}>
        {reels.map((r) => (
          <motion.button key={r.id} className="reel-item" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.99 }} onClick={() => open(r.src)}>
            <img src={r.thumb} alt={`${r.title} thumbnail`} />
            <span className="reel-label">{r.title}</span>
          </motion.button>
        ))}
      </motion.div>
    </section>
  )
}


