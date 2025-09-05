import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function SelectColorScheme() {
  const [selectedScheme, setSelectedScheme] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()

  // Get category and theme from URL params or location state
  const searchParams = new URLSearchParams(location.search)
  const category = searchParams.get('category') || location.state?.category
  const theme = searchParams.get('theme') || location.state?.theme

  useEffect(() => {
    // If we don't have category or theme, redirect back to category selection
    if (!category || !theme) {
      navigate('/category')
    }
  }, [category, theme, navigate])

  const colorSchemes = [
    {
      id: 'Warm Neutrals',
      name: 'Warm Neutrals',
      colors: ['#FDF6E9', '#E5D7B4', '#876A3B', '#3A2E19']
    },
    {
      id: 'Coastal Blue',
      name: 'Coastal Blue',
      colors: ['#F2EBE6', '#C7BBB5', '#547088', '#1C3144']
    },
    {
      id: 'Blush & Rose',
      name: 'Blush & Rose',
      colors: ['#FAE6E1', '#F5B5A7', '#E5918D', '#D17076']
    },
    {
      id: 'Rich Terracotta',
      name: 'Rich Terracotta',
      colors: ['#FDF0D5', '#DEBF91', '#BF3B45', '#8C1C22']
    },
    {
      id: 'Black & White',
      name: 'Black & White',
      colors: ['#FFFFFF', '#F5F5F5', '#333333', '#000000']
    }
  ]

  const handleSchemeSelect = (schemeId) => {
    setSelectedScheme(schemeId)
  }

  const handleContinue = () => {
    if (!selectedScheme) {
      alert('Please select a color scheme')
      return
    }

    // Navigate to size selection with all parameters
    const nextState = {
      category,
      theme,
      colorScheme: selectedScheme
    }

    navigate('/size', { state: nextState })
  }

  return (
    <main className="container">
      <h1 className="main-title">Select Your Color Scheme</h1>
      <p className="main-subtitle">Choose a color palette that matches your style</p>

      {/* Progress steps */}
      <div className="progress-steps">
        <div className="step completed">1</div>
        <div className="step-line"></div>
        <div className="step completed">2</div>
        <div className="step-line"></div>
        <div className="step active">3</div>
        <div className="step-line"></div>
        <div className="step">4</div>
      </div>

      <div className="color-schemes-container">
        {colorSchemes.map((scheme) => (
          <div
            key={scheme.id}
            className={`color-scheme-card ${selectedScheme === scheme.id ? 'selected' : ''}`}
            onClick={() => handleSchemeSelect(scheme.id)}
          >
            <div className="color-palette">
              {scheme.colors.map((color, index) => (
                <div
                  key={index}
                  className="color-swatch"
                  style={{ backgroundColor: color }}
                ></div>
              ))}
            </div>
            <div className="color-scheme-label">
              <span>{scheme.name}</span>
              <input
                type="checkbox"
                className="scheme-checkbox"
                checked={selectedScheme === scheme.id}
                readOnly
              />
            </div>
          </div>
        ))}
      </div>

      <button
        className="create-design-btn"
        onClick={handleContinue}
        disabled={!selectedScheme}
      >
        Continue 
      </button>
      
      <p className="guarantee-text">Get a design you'll love - guaranteed!</p>
    </main>
  )
} 