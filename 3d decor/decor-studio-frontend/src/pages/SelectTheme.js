import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const themes = [
  'Modern',
  'Furnished',
  'Minimal',

]

export default function SelectTheme() {
  const navigate = useNavigate()
  const location = useLocation()
  const [theme, setTheme] = useState('')
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false)
  const [projectData, setProjectData] = useState(null)
  const [category, setCategory] = useState('')

  useEffect(() => {
    // Check if we're coming from a project edit
    if (location.state?.projectId) {
      setProjectData(location.state)
      setCategory(location.state.category)
      // Pre-select the theme if it exists
      if (location.state.theme) {
        setTheme(location.state.theme)
      }
    } else {
      // Get category from URL parameters (normal flow)
      const urlCategory = new URLSearchParams(location.search).get('category')
      if (urlCategory) {
        setCategory(urlCategory)
      }
    }
  }, [location.state, location.search])

  const goNext = () => {
    if (!theme) {
      alert('Please select a theme')
      return
    }

    // Navigate to color scheme selection
    const nextState = {
      category,
      theme: theme
    }

    navigate('/colorscheme', { state: nextState })
  }

  const toggleThemeDropdown = () => {
    setIsThemeDropdownOpen(!isThemeDropdownOpen)
  }

  const selectTheme = (selectedTheme) => {
    setTheme(selectedTheme)
    setIsThemeDropdownOpen(false)
  }

  return (
    <main className="container">
      <h1 className="main-title">
        {projectData ? 'Edit Theme' : `Select Theme for your ${category?.toLowerCase()}`}
      </h1>
      <p className="main-subtitle">
        {projectData 
          ? 'Continue customizing your design theme' 
          : 'We will help you to design your personal favorite room.'
        }
      </p>

      {/* Progress steps */}
      <div className="progress-steps">
        <div className="step completed">1</div>
        <div className="step-line"></div>
        <div className="step active">2</div>
        <div className="step-line"></div>
        <div className="step">3</div>
        <div className="step-line"></div>
        <div className="step">4</div>
      </div>

      {/* Theme selection */}
      <div className="theme-selection-container">
        <h2>Select your Theme</h2>
        <div className="dropdown-container">
          <div className="custom-dropdown">
            <div 
              className="dropdown-header"
              onClick={toggleThemeDropdown}
            >
              <img src="/room icons/heart.svg" alt="Heart Icon" className="heart-icon" width="20" height="20" />
              <span className="dropdown-title">{theme || "Choose your favorite theme"}</span>
              <img src="/room icons/chevron.svg" alt="Chevron Icon" className="arrow-icon" width="16" height="16" />
            </div>
            
            {isThemeDropdownOpen && (
              <div className="dropdown-list">
                {themes.map(t => (
                  <div
                    key={t}
                    className="dropdown-item"
                    onClick={() => selectTheme(t)}
                  >
                    <span>{t}</span>
                    <span className="check-icon">{theme === t ? "✓" : ""}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <button 
        id="continueBtn" 
        className="continue-btn" 
        disabled={!theme}
        onClick={goNext}
      >
        {projectData ? 'Continue Design' : 'Continue'}
      </button>
      <p className="guarantee-text">Get a design you'll love - guaranteed!</p>
    </main>
  )
} 