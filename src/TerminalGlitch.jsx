import React, { useState, useEffect } from 'react'
import './TerminalGlitch.css'

function TerminalGlitch() {
  const [currentText, setCurrentText] = useState('')
  const [showVideo, setShowVideo] = useState(false)
  const [showGlitch, setShowGlitch] = useState(false)
  const [showVideoGlitch, setShowVideoGlitch] = useState(false)
  const [lines, setLines] = useState([])
  const [videoEnded, setVideoEnded] = useState(false)
  const [isTyping, setIsTyping] = useState(true)

  const firstCommand = '> EXECUTING: {ORDINAL_HIVE_v1.0}'
  const remainingCommands = [
    '> LOADING: {Hive_Swap}',
    '> CONNECTING: {Aggregation}',
    '> CONNECTING: {v1_0_0}',
    '> CONNECTING: {Bitcoin_BRC2.0}'
  ]

  useEffect(() => {
    // Type out first command
    let charIndex = 0
    const typingInterval = setInterval(() => {
      if (charIndex < firstCommand.length) {
        setCurrentText(firstCommand.substring(0, charIndex + 1))
        charIndex++
      } else {
        clearInterval(typingInterval)
        // Wait a bit, then glitch
        setTimeout(() => {
          setShowGlitch(true)
          setTimeout(() => {
            setShowGlitch(false)
            setShowVideo(true)
            setIsTyping(false)
          }, 300)
        }, 500)
      }
    }, 50)

    return () => clearInterval(typingInterval)
  }, [])

  const handleVideoEnd = () => {
    setVideoEnded(true)
    // Glitch on video before transition
    setShowVideoGlitch(true)
    setTimeout(() => {
      setShowVideoGlitch(false)
      setShowVideo(false)
      // Glitch back to terminal
      setShowGlitch(true)
      setTimeout(() => {
        setShowGlitch(false)
        // Start typing remaining commands
        let lineIndex = 0
        const commandInterval = setInterval(() => {
          if (lineIndex < remainingCommands.length) {
            setLines(prev => [...prev, remainingCommands[lineIndex]])
            lineIndex++
          } else {
            clearInterval(commandInterval)
          }
        }, 800)
      }, 300)
    }, 200)
  }

  return (
    <div className="terminal-glitch-container">
      {!showVideo && (
        <div className={`terminal-screen ${showGlitch ? 'glitch' : ''}`}>
          <div className="terminal-content">
            {isTyping && (
              <div className="terminal-line">
                {currentText}
                <span className="cursor">_</span>
              </div>
            )}
            {!isTyping && !showGlitch && (
              <>
                <div className="terminal-line">{firstCommand}</div>
                {videoEnded && lines.map((line, idx) => (
                  <div key={idx} className="terminal-line">
                    {line}
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}
      
      {showVideo && (
        <div className={`video-container ${showVideoGlitch ? 'glitch' : ''}`}>
          <video
            src="/Ring_bell (2).mp4"
            autoPlay
            onEnded={handleVideoEnd}
            className="bell-video"
          />
        </div>
      )}
    </div>
  )
}

export default TerminalGlitch
