import React from 'react'
import { motion } from 'framer-motion'

const testimonials = [
  { id: 't1', quote: 'Vin elevated our brand video with sharp pacing and beautiful color.', author: 'Maya R., Creative Director' },
  { id: 't2', quote: 'Retention jumped 35% after Vin revamped our talking head edits.', author: 'Leo P., YouTube Producer' },
  { id: 't3', quote: 'Professional, fast, and collaborative—highly recommended.', author: 'Clara S., Founder' },
]

export function Testimonials() {
  return (
    <section className="testimonials" aria-label="Testimonials">
      <div className="container">
        <header className="section-header">
          <h2>What clients say</h2>
          <p>Results-focused edits, smooth collaboration.</p>
        </header>
        <div className="testi-grid">
          {testimonials.map(t => (
            <motion.blockquote key={t.id} className="testi" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
              <p>“{t.quote}”</p>
              <cite>— {t.author}</cite>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}


