import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const categories = [
  { name: 'Bathroom', icon: '/room icons/bathroom.png', value: 'Bathroom' },
  { name: 'Bedroom', icon: '/room icons/bedroom.png', value: 'Bedroom' },
  { name: 'Gaming Room', icon: '/room icons/bedroom.png', value: 'Gaming Room' },
  { name: 'Kitchen', icon: '/room icons/kitchen.png', value: 'Kitchen' },
  { name: 'Study Room', icon: '/room icons/small offic study.png', value: 'Study Room' },
  { name: 'TV Lounge', icon: '/room icons/living room.png', value: 'TV Lounge' }
]

export default function SelectCategory() {
  const navigate = useNavigate()
  const location = useLocation()
  const [category, setCategory] = useState('')
  const [projectData, setProjectData] = useState(null)

  useEffect(() => {
    // Check if we're coming from a project edit
    if (location.state?.projectId) {
      setProjectData(location.state)
      // Pre-select the category if it exists
      if (location.state.category) {
        setCategory(location.state.category)
      }
    }
  }, [location.state])

  const goNext = () => {
    if (category) {
      if (projectData) {
        // Project edit flow - use state
        const nextState = {
          category: category,
          ...(projectData && {
            projectId: projectData.projectId,
            templateId: projectData.templateId,
            size: projectData.size,
            theme: projectData.theme
          })
        }
        navigate('/theme', { state: nextState })
      } else {
        // Normal flow - use URL parameters
        navigate(`/theme?category=${encodeURIComponent(category)}`)
      }
    }
  }

  return (
    <main className="container">
      <h1 className="main-title">
        {projectData ? 'Edit Your Project' : 'Choose Your Room'}
      </h1>
      <p className="main-subtitle">
        {projectData 
          ? 'Continue customizing your design' 
          : 'Select the type of room you want to design'
        }
      </p>

      {/* Progress steps */}
      <div className="progress-steps">
        <div className="step active">1</div>
        <div className="step-line"></div>
        <div className="step">2</div>
        <div className="step-line"></div>
        <div className="step">3</div>
        <div className="step-line"></div>
        <div className="step">4</div>
      </div>

      {/* Room selection grid */}
      <div className="room-grid">
        {categories.map(room => (
          <div
            key={room.value}
            className={`room-card${category === room.value ? ' selected' : ''}`}
            data-room={room.value}
            onClick={() => setCategory(room.value)}
          >
            <img src={room.icon} alt={room.name} className="room-icon" />
            <span className="room-name">{room.name}</span>
          </div>
        ))}
      </div>

      <button 
        id="continueBtn" 
        className="continue-btn" 
        disabled={!category}
        onClick={goNext}
      >
        {projectData ? 'Continue Design' : 'Continue'}
      </button>
      <p className="guarantee-text">Get a design you'll love - guaranteed!</p>
    </main>
  )
}

