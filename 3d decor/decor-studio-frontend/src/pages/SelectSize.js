import { useNavigate, useLocation } from 'react-router-dom'
import { useState, useContext, useEffect } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import api from '../api'

// Standard room sizes for each category (only 3 options: small, medium, large)
const standardRoomSizes = {
  Bathroom: [
    { name: 'Small Bathroom', length: 5, width: 8, height: 8 },
    { name: 'Full Bathroom', length: 8, width: 10, height: 8 },
    { name: 'Master Bathroom', length: 10, width: 12, height: 8 }
  ],
  Bedroom: [
    { name: 'Small Bedroom', length: 8, width: 10, height: 8 },
    { name: 'Standard Bedroom', length: 10, width: 12, height: 8 },
    { name: 'Master Bedroom', length: 14, width: 16, height: 9 }
  ],
  'Gaming Room': [
    { name: 'Small Gaming Room', length: 10, width: 12, height: 8 },
    { name: 'Medium Gaming Room', length: 12, width: 15, height: 8 },
    { name: 'Large Gaming Room', length: 15, width: 18, height: 9 }
  ],
  Kitchen: [
    { name: 'Small Kitchen', length: 8, width: 10, height: 8 },
    { name: 'Medium Kitchen', length: 10, width: 12, height: 8 },
    { name: 'Large Kitchen', length: 12, width: 15, height: 9 }
  ],
  'Study Room': [
    { name: 'Small Study Room', length: 8, width: 10, height: 8 },
    { name: 'Medium Study Room', length: 10, width: 12, height: 8 },
    { name: 'Large Study Room', length: 12, width: 15, height: 9 }
  ],
  'TV Lounge': [
    { name: 'Small TV Lounge', length: 10, width: 12, height: 8 },
    { name: 'Medium TV Lounge', length: 12, width: 15, height: 8 },
    { name: 'Large TV Lounge', length: 15, width: 18, height: 9 }
  ]
}

export default function SelectSize() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useContext(AuthContext)
  const [selectedSize, setSelectedSize] = useState('')
  const [trialUsesLeft, setTrialUsesLeft] = useState(null)
  const [projectData, setProjectData] = useState(null)

  // Get category, theme, and color scheme from URL params or location state
  const searchParams = new URLSearchParams(location.search)
  const category = searchParams.get('category') || location.state?.category
  const theme = searchParams.get('theme') || location.state?.theme
  const colorScheme = searchParams.get('colorScheme') || location.state?.colorScheme
  const sizes = ['small','medium','large']

  // Get the standard sizes for the selected category
  const sizeData = standardRoomSizes[category] || []

  useEffect(() => {
    // Check if we're coming from a project edit
    if (location.state?.projectId) {
      setProjectData(location.state)
      // Pre-select the size if it exists
      if (location.state.size) {
        setSelectedSize(location.state.size)
      }
    }
  }, [location.state])

  useEffect(() => {
    if (user && !user.subscription?.plan) {
      setTrialUsesLeft(Math.max(0, 5 - (user.trialUses || 0)))
    }
  }, [user])

  const handleSizeSelect = (size) => {
    setSelectedSize(size)
  }

  const handleCreateDesign = async () => {
    if (!selectedSize) {
      alert('Please select a size')
      return
    }

    if (user && !user.subscription?.plan && trialUsesLeft <= 0) {
      alert('You have reached your trial limit. Please subscribe to continue designing.')
      navigate('/plans')
      return
    }

    // Show loading state
    const button = document.querySelector('.continue-btn')
    const originalText = button.textContent
    button.textContent = 'Finding your perfect template...'
    button.disabled = true

    try {
      // Build query string with all parameters
      const params = new URLSearchParams()
      if (category) params.append('category', category)
      if (selectedSize) params.append('size', selectedSize)
      if (theme) params.append('theme', theme)
      if (colorScheme) params.append('colorScheme', colorScheme)
      
      // Fetch matching templates
      const response = await api(`/templates?${params.toString()}`)
      const templates = await response.json()
      
      if (templates && templates.length > 0) {
        // Select the first (best matching) template
        const bestTemplate = templates[0]
        
        if (projectData) {
          // Editing existing project
          navigate(`/studio?tpl=${bestTemplate._id}&loading=true`, {
            state: {
              projectId: projectData.projectId,
              templateId: projectData.templateId,
              category,
              theme,
              colorScheme,
              size: selectedSize
            }
          })
        } else {
          // New design - go directly to 3D view
          navigate(`/studio?tpl=${bestTemplate._id}&loading=true`, {
            state: {
              category,
              theme,
              colorScheme,
              size: selectedSize
            }
          })
        }
      } else {
        // No templates found - fallback to templates page
        alert('No templates found for your selection. Please try different options.')
        if (projectData) {
          navigate('/templates', {
            state: {
              projectId: projectData.projectId,
              templateId: projectData.templateId,
              category,
              theme,
              colorScheme,
              size: selectedSize
            }
          })
        } else {
          navigate('/templates', {
            state: {
              category,
              theme,
              colorScheme,
              size: selectedSize
            }
          })
        }
      }
    } catch (error) {
      console.error('Error finding template:', error)
      alert('Error finding template. Please try again.')
      
      // Reset button
      button.textContent = originalText
      button.disabled = false
    }
  }

  return (
    <main className="container">
      <h1 className="main-title">
        {projectData ? 'Edit Size' : `${category} / ${theme} — Select Size`}
      </h1>
      <p className="main-subtitle">
        {projectData 
          ? 'Continue customizing your design size' 
          : 'Choose the size that matches your room dimensions'
        }
      </p>

      {/* Progress steps */}
      <div className="progress-steps">
        <div className="step completed">1</div>
        <div className="step-line"></div>
        <div className="step completed">2</div>
        <div className="step-line"></div>
        <div className="step completed">3</div>
        <div className="step-line"></div>
        <div className="step active">4</div>
      </div>

      <div className="standard-sizes-container">
        <div className="standard-sizes-grid">
          {sizeData.map((sz, i) => (
            <div
              key={sz.name}
              className={`standard-size-card${selectedSize === sizes[i] ? ' selected' : ''}`}
              onClick={() => handleSizeSelect(sizes[i])}
            >
              <h3>{sz.name}</h3>
              <div className="size-dimensions">
                <span>{sz.length}' × {sz.width}'</span>
                <span>Height: {sz.height}'</span>
              </div>
              <div className="size-area">{sz.length * sz.width} sq ft</div>
            </div>
          ))}
        </div>
      </div>

      <button
        className="continue-btn"
        onClick={handleCreateDesign}
        disabled={!selectedSize || (user && !user.subscription?.plan && trialUsesLeft <= 0)}
      >
        {user && !user.subscription?.plan && trialUsesLeft <= 0 
          ? 'Subscribe to Continue' 
          : 'Create My Design'
        }
      </button>
      
      {/* Trial Usage Indicator */}
      {user && !user.subscription?.plan && trialUsesLeft !== null && (
        <div className="trial-usage-info">
          <p className="trial-usage-text">
            <strong>Free Trial:</strong> {trialUsesLeft} of 5 designs remaining
          </p>
          {trialUsesLeft === 0 && (
            <p className="trial-expired-warning">
              You've used all your free trials. <button 
                className="upgrade-link" 
                onClick={() => navigate('/plans')}
              >
                Upgrade to continue designing
              </button>
            </p>
          )}
        </div>
      )}
      
      <p className="guarantee-text">Get a design you'll love - guaranteed!</p>
    </main>
  )
}

