import React, { useState, useEffect, useRef } from 'react'
import './GlitchVideo.css'

function GlitchVideo() {
  const [isGlitching, setIsGlitching] = useState(false)
  const [showReadyText, setShowReadyText] = useState(false)
  const [scanlines, setScanlines] = useState([])
  const videoRef = useRef(null)
  const audioRef = useRef(null)

  useEffect(() => {
    // Play video and audio when component mounts
    const playMedia = async () => {
      try {
        if (videoRef.current) {
          await videoRef.current.play()
        }
        if (audioRef.current) {
          audioRef.current.volume = 0.5 // Set volume to 50%
          await audioRef.current.play()
        }
      } catch (err) {
        console.log('Media play error:', err)
      }
    }
    
    playMedia()

    // Set up glitch intervals - more frequent and dramatic
    let glitchTimeout
    
    const scheduleNextGlitch = () => {
      // Randomly trigger glitch between 2-6 seconds
      const delay = Math.random() * 4000 + 2000
      
      glitchTimeout = setTimeout(() => {
        setIsGlitching(true)
        setShowReadyText(true)
        
        // Create random scanlines during glitch
        const newScanlines = []
        for (let i = 0; i < 5; i++) {
          newScanlines.push({
            id: Math.random(),
            top: Math.random() * 100,
            delay: Math.random() * 300
          })
        }
        setScanlines(newScanlines)
        
        // Glitch duration: 0.8-1.8 seconds for more dramatic effect
        const glitchDuration = Math.random() * 1000 + 800
        
        setTimeout(() => {
          setIsGlitching(false)
          setShowReadyText(false)
          setScanlines([])
          
          // Schedule next glitch
          scheduleNextGlitch()
        }, glitchDuration)
      }, delay)
    }

    // Start the first glitch
    scheduleNextGlitch()

    return () => {
      if (glitchTimeout) {
        clearTimeout(glitchTimeout)
      }
    }
  }, [])

  return (
    <div className="glitch-video-container">
      {/* Square 1 - Outer Frame */}
      <div className="square-1">
        <div 
          className="ready-text-outer"
          data-text="ARE YOU READY"
        >
          ARE YOU READY
        </div>
      </div>

      {/* Square 2 - Inner Frame */}
      <div className={`square-2 ${isGlitching ? 'glitching' : ''}`}>
        <video
          ref={videoRef}
          className="stock-video"
          src="/stock_market_1995.mp4"
          loop
          muted
          playsInline
        />
        
        {/* Overlay text */}
        <div className="video-overlay">
          {/* "Are you ready" text that appears during glitch */}
          {showReadyText && (
            <div 
              className="ready-text-inner glitch-active"
              data-text="ARE YOU READY"
            >
              ARE YOU READY
            </div>
          )}
          
          {/* Random scanlines during glitch */}
          {isGlitching && scanlines.map((line) => (
            <div
              key={line.id}
              className="glitch-scanline"
              style={{
                top: `${line.top}%`,
                animationDelay: `${line.delay}ms`
              }}
            />
          ))}
        </div>
      </div>

      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src="/sound_effect.m4a"
        loop
      />
    </div>
  )
}

export default GlitchVideo
