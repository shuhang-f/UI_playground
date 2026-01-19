import React, { useEffect, useRef, useState } from 'react'
import './DropdownText.css'

function DropdownText() {
  const canvasRef = useRef(null)
  const [key, setKey] = useState(0)
  
  // Special text as one horizontal line
  const specialText = '| > ORDINALS BULL RUN'
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?"
    const fontSize = 14
    const columns = canvas.width / fontSize
    const drops = []

    // Initialize regular matrix drops with trailing effect
    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * -100
    }

    function draw() {
      // Fade effect for matrix rain
      ctx.fillStyle = 'rgba(26, 26, 26, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw regular matrix characters with trailing effect
      ctx.font = `${fontSize}px Roboto Mono`
      for (let i = 0; i < drops.length; i++) {
        const text = matrix[Math.floor(Math.random() * matrix.length)]
        const x = i * fontSize
        const y = drops[i] * fontSize

        // Dimmer green for random matrix letters
        ctx.fillStyle = `rgba(0, 255, 0, ${Math.random() * 0.5 + 0.3})`
        ctx.fillText(text, x, y)

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
    }

    const interval = setInterval(draw, 50)

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Create multiple instances with staggered delays
  const numLines = 5
  
  // WSJ newspaper images - flipping through one by one
  const wsjImages = [
    '/wsj1.jpg',
    '/wsj2.webp',
    '/wsj3.jpg',
    '/wsj4.jpg'
  ]
  
  return (
    <div className="dropdown-text-container">
      <canvas ref={canvasRef} className="dropdown-canvas" />
      
      {/* WSJ Newspaper Slideshow - PowerPoint Style */}
      <div className="wsj-slideshow-container">
        {wsjImages.map((image, index) => (
          <div 
            key={index}
            className="wsj-slide"
            style={{
              animationDelay: `${index * 0.25}s`
            }}
          >
            <img 
              src={image}
              alt={`WSJ Newspaper ${index + 1}`}
              className="wsj-slide-image"
            />
          </div>
        ))}
      </div>
      
      {Array.from({ length: numLines }).map((_, index) => (
        <div 
          key={`${key}-${index}`} 
          className="special-text-dropdown"
          style={{
            animationDelay: `${index * 1.5}s`
          }}
        >
          {specialText}
        </div>
      ))}
    </div>
  )
}

export default DropdownText
