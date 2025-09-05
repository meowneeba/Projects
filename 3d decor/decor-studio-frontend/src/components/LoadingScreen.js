import { useEffect, useState } from 'react'

export default function LoadingScreen({ onComplete, waitFor3D = false }) {
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)
  
  const steps = [
    "Analyzing your preferences...",
    "Matching room dimensions...",
    "Applying selected theme...",
    "Generating 3D layout...",
    "Optimizing lighting...",
    "Loading 3D model...",
    "Finalizing your design..."
  ]

  useEffect(() => {
    const minDuration = 15000 // Always 15 seconds minimum
    const interval = 100 // Update every 100ms
    const totalSteps = steps.length
    const stepDuration = minDuration / totalSteps

    let currentTime = 0
    let completed = false
    
    console.log('LoadingScreen: Starting with 15 second duration')
    
    const timer = setInterval(() => {
      currentTime += interval
      const newProgress = (currentTime / minDuration) * 100
      setProgress(Math.min(newProgress, 100))

      const currentStepIndex = Math.floor((currentTime / stepDuration))
      if (currentStepIndex < totalSteps) {
        setCurrentStep(currentStepIndex)
      }

      console.log(`LoadingScreen: ${currentTime}ms / ${minDuration}ms = ${newProgress}%`)

      // Always complete after minimum 15 seconds, regardless of model loading
      if (currentTime >= minDuration && !completed) {
        completed = true
        console.log('LoadingScreen: Completing after 15 seconds')
        clearInterval(timer)
        setProgress(100)
        setTimeout(() => {
          console.log('LoadingScreen: Calling onComplete')
          onComplete()
        }, 1000) // Increased delay to ensure smooth transition
      }
    }, interval)

    return () => {
      console.log('LoadingScreen: Cleanup - clearing timer')
      clearInterval(timer)
    }
  }, [onComplete])

  return (
    <div className="loading-overlay">
      <div className="loading-container">
        <div className="loading-header">
          <div className="loading-logo">
            <div className="logo-icon">🎨</div>
            <h2>Decor Studio</h2>
          </div>
          <h1 className="loading-title">Generating Your Perfect Design</h1>
          <p className="loading-subtitle">We're crafting a personalized 3D room just for you</p>
        </div>

        <div className="loading-progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="progress-text">{Math.round(progress)}%</div>
        </div>

        <div className="loading-steps">
          <div className="current-step">
            <div className="step-icon">✨</div>
            <span>{steps[currentStep]}</span>
          </div>
          
          <div className="steps-list">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={`step-item ${index <= currentStep ? 'completed' : ''}`}
              >
                <div className="step-dot">
                  {index < currentStep ? '✓' : index === currentStep ? '●' : '○'}
                </div>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>


      </div>
    </div>
  )
} 