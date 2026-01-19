import React, { useState, useEffect } from 'react'
import './App.css'
import RotatingMenu from './RotatingMenu'
import TerminalGlitch from './TerminalGlitch'

function App() {
  const [activeTab, setActiveTab] = useState('original')
  const [lines, setLines] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [showBlurredUI, setShowBlurredUI] = useState(false)
  const [swapText, setSwapText] = useState('')
  const [initiateSwapText, setInitiateSwapText] = useState('')
  const [showButton, setShowButton] = useState(false)
  const [showTerminal, setShowTerminal] = useState(false)
  const [fadeOutText, setFadeOutText] = useState(false)

  const messages = [
    '> LOADING: {Hive}',
    '> CONNECTING: {Peer_to_Peer}',
    '> CONNECTING: {v1_0_0}',
    '> CONNECTING: {Bitcoin_BRC2.0}'
  ]

  const handleButtonClick = () => {
    if (isLoading) return
    
    setShowButton(false)
    setShowTerminal(true)
    setIsLoading(true)
    setLines([])
    
    messages.forEach((message, index) => {
      setTimeout(() => {
        setLines(prev => [...prev, { text: message, index }])
        if (index === messages.length - 1) {
          setIsLoading(false)
        }
      }, (index + 1) * 800)
    })
  }

  const handleUIDemoClick = () => {
    setShowBlurredUI(true)
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setShowBlurredUI(false)
    setSwapText('')
    // Reset original tab state
    if (tab === 'original') {
      setInitiateSwapText('')
      setShowButton(false)
      setShowTerminal(false)
      setLines([])
      setFadeOutText(false)
    }
  }

  useEffect(() => {
    if (showBlurredUI) {
      const targetText = '{Swap Coming Soon}'
      setSwapText('')
      
      targetText.split('').forEach((char, index) => {
        setTimeout(() => {
          setSwapText(prev => prev + char)
        }, (index + 1) * 100)
      })
    }
  }, [showBlurredUI])

  // Typing animation for "Initiate swap" in original tab
  useEffect(() => {
    if (activeTab === 'original' && !showButton && !showTerminal && !fadeOutText) {
      const targetText = '{Initiate Swap}'
      setInitiateSwapText('')
      setFadeOutText(false)
      
      targetText.split('').forEach((char, index) => {
        setTimeout(() => {
          setInitiateSwapText(prev => prev + char)
          // After typing is complete, fade out text then show button
          if (index === targetText.length - 1) {
            setTimeout(() => {
              setFadeOutText(true)
              setTimeout(() => {
                setShowButton(true)
                setInitiateSwapText('')
              }, 500) // Wait for fade-out animation
            }, 500) // Brief pause after typing
          }
        }, (index + 1) * 80)
      })
    }
  }, [activeTab, showButton, showTerminal, fadeOutText])

  return (
    <div className="app">
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'original' ? 'active' : ''}`}
          onClick={() => handleTabChange('original')}
        >
          Original UI
        </button>
        <button 
          className={`tab-button ${activeTab === 'rotating' ? 'active' : ''}`}
          onClick={() => handleTabChange('rotating')}
        >
          Rotating Menu
        </button>
        <button 
          className={`tab-button ${activeTab === 'demo' ? 'active' : ''}`}
          onClick={() => handleTabChange('demo')}
        >
          UI Demo
        </button>
        <button 
          className={`tab-button ${activeTab === 'glitch' ? 'active' : ''}`}
          onClick={() => handleTabChange('glitch')}
        >
          Terminal Glitch
        </button>
      </div>

      {activeTab === 'original' && (
        <>
          {showTerminal && (
            <div className="terminal-lines">
              {lines.map((line, idx) => (
                <div
                  key={idx}
                  className={`terminal-line ${line.index === 1 || line.index === 3 ? 'green' : ''}`}
                >
                  {line.text}
                </div>
              ))}
            </div>
          )}

          {showButton && (
            <div className={`center-container ${showButton ? 'fade-in' : 'fade-out'}`}>
              <button className="hive-button" onClick={handleButtonClick}>
                <img 
                  src="/Logo-noname-nobackground.png" 
                  alt="Hive Logo" 
                  className="hive-icon"
                />
              </button>
            </div>
          )}

          {(!showButton || fadeOutText) && !showTerminal && initiateSwapText && (
            <div className={`initiate-swap-text ${fadeOutText ? 'fade-out' : ''}`}>
              {initiateSwapText}
            </div>
          )}
        </>
      )}

      {activeTab === 'rotating' && (
        <RotatingMenu />
      )}

      {activeTab === 'demo' && (
        <div className="ui-demo-container">
          {showBlurredUI && (
            <div className="blurred-website">
              <img
                src="/dark_UI.png"
                alt="Dark UI"
                className="website-image"
              />
              <div className="swap-coming-soon">
                {swapText}
              </div>
            </div>
          )}
          
          <div className={`demo-content ${showBlurredUI ? 'faded' : ''}`}>
            <div className="center-container">
              <button className="hive-button" onClick={handleUIDemoClick}>
                <img 
                  src="/Logo-noname-nobackground.png" 
                  alt="Hive Logo" 
                  className="hive-icon"
                />
              </button>
            </div>

            <div className="bottom-prompt">
              {'{ INITIATE SWAP }'}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'glitch' && (
        <TerminalGlitch />
      )}
    </div>
  )
}

export default App
