import React from 'react'

export const CompareContext = React.createContext({})

export function CompareProvider({ children }) {
  return <CompareContext.Provider value={{}}>{children}</CompareContext.Provider>
}

export function CompareSlider({ beforeSrc, afterSrc, defaultValue = 50 }) {
  const [value, setValue] = React.useState(defaultValue)
  const beforeStyle = { clipPath: `inset(0 ${100 - value}% 0 0)` }
  const afterStyle = { clipPath: `inset(0 0 0 ${value}%)` }
  return (
    <div className="card-media split-compare">
      <img src={beforeSrc} alt="Before grading" className="before" style={beforeStyle} />
      <img src={afterSrc} alt="After grading" className="after" style={afterStyle} />
      <input type="range" className="compare-slider" min="0" max="100" value={value} onChange={(e) => setValue(Number(e.target.value))} aria-label="Before after slider" />
    </div>
  )
}


