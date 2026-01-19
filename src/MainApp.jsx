import React, { useState } from 'react'
import App from './App'
import RotatingMenu from './RotatingMenu'
import DropdownText from './DropdownText'
import GlitchVideo from './GlitchVideo'
import './MainApp.css'

function MainApp() {
  const [currentView, setCurrentView] = useState('glitch') // 'original', 'rotating', 'dropdown', or 'glitch'

  return (
    <div className="main-app">
      <div className="view-toggle">
        <button 
          className={`toggle-btn ${currentView === 'original' ? 'active' : ''}`}
          onClick={() => setCurrentView('original')}
        >
          Original UI
        </button>
        <button 
          className={`toggle-btn ${currentView === 'rotating' ? 'active' : ''}`}
          onClick={() => setCurrentView('rotating')}
        >
          Rotating Menu
        </button>
        <button 
          className={`toggle-btn ${currentView === 'dropdown' ? 'active' : ''}`}
          onClick={() => setCurrentView('dropdown')}
        >
          Dropdown Text
        </button>
        <button 
          className={`toggle-btn ${currentView === 'glitch' ? 'active' : ''}`}
          onClick={() => setCurrentView('glitch')}
        >
          Glitch Video
        </button>
      </div>
      
      {currentView === 'original' && <App />}
      {currentView === 'rotating' && <RotatingMenu />}
      {currentView === 'dropdown' && <DropdownText />}
      {currentView === 'glitch' && <GlitchVideo />}
    </div>
  )
}

export default MainApp
