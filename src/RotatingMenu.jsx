import React, { useState, useEffect } from 'react'
import './RotatingMenu.css'

function RotatingMenu() {
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const options = [
    { text: '|> Ordinals Bull Run', color: 'red' },
    { text: '|> Ordinals Bull Run', color: 'yellow' },
    { text: '|> Ordinals Bull Run', color: 'green' }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % options.length)
    }, 1200) // Rotate every 1.2 seconds (faster)

    return () => clearInterval(interval)
  }, [options.length])

  return (
    <div className="rotating-menu-container">
      <div className="rotating-menu">
        {options.map((option, index) => {
          const position = (index - currentIndex + options.length) % options.length
          const offset = (position - 1) * 60
          const scale = position === 1 ? 1 : 0.85
          // All three lines visible: center is bright, others are dimmer
          const opacity = position === 1 ? 1 : 0.6
          const brightness = position === 1 ? 1 : 0.75
          
          return (
            <div
              key={index}
              className={`rotating-menu-item rotating-menu-item-${option.color}`}
              style={{
                transform: `translateY(${offset}px) scale(${scale})`,
                opacity: opacity,
                filter: `brightness(${brightness})`,
                zIndex: position === 1 ? 3 : position === 0 || position === 2 ? 2 : 1
              }}
            >
              {option.text}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default RotatingMenu
