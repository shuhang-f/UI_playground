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

  const messages = [
    '> LOADING: {Hive}',
    '> CONNECTING: {Peer_to_Peer}',
    '> CONNECTING: {v1_0_0}',
    '> CONNECTING: {Bitcoin_BRC2.0}'
  ]

  const handleButtonClick = () => {
    if (isLoading) return
    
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

          <div className="center-container">
            <button className="hive-button" onClick={handleButtonClick}>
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
