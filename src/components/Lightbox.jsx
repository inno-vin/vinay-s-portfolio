import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export const LightboxContext = React.createContext({ open: () => {}, close: () => {} })

export function LightboxProvider({ children }) {
  const [src, setSrc] = React.useState(null)

  const open = (s) => setSrc(s)
  const close = () => setSrc(null)

  return (
    <LightboxContext.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>
        {src && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden={false} role="dialog" aria-label="Video Player">
            <div className="lightbox-backdrop" onClick={close}></div>
            <motion.div className="lightbox-content" role="document" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}>
              <button className="lightbox-close" aria-label="Close" onClick={close}>×</button>
              <div className="lightbox-media">
                {src.endsWith('.mp4') ? (
                  <video src={src} controls autoPlay playsInline style={{ width: '100%', height: 'auto' }} />
                ) : (
                  <iframe src={src} title="video" frameBorder="0" allow="autoplay; fullscreen" allowFullScreen style={{ width: '100%', aspectRatio: '16/9' }} />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  )
}

export function useLightbox() {
  return React.useContext(LightboxContext)
}


