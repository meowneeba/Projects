import { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'
import { AuthContext } from '../contexts/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { setUser } = useContext(AuthContext)
  const navigate = useNavigate()
  
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateField = (fieldName, value) => {
    switch (fieldName) {
      case 'email':
        if (!value) return 'Email is required'
        if (!validateEmail(value)) return 'Invalid email. Please enter correct email'
        return null
      case 'password':
        if (!value) return 'Password is required'
        if (value.length < 6) return 'Password must be at least 6 characters'
        return null
      default:
        return null
    }
  }

  const handleFieldBlur = (fieldName, value) => {
    const error = validateField(fieldName, value)
    setErrors(prev => ({
      ...prev,
      [fieldName]: error
    }))
  }

  const handleFieldChange = (fieldName, value, setter) => {
    setter(value)
    // Clear error when user starts typing
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: null
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(email)) {
      newErrors.email = 'Invalid email. Please enter correct email'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const submit = () => {
    if (!validateForm()) return
    
    setIsSubmitting(true)
    setErrors({})
    
    api('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    })
      .then(r => r.json())
      .then(data => {
        if (data.token) {
          localStorage.setItem('token', data.token)
          api('/auth/me', { method: 'GET' })
            .then(r => r.json())
            .then(u => {
              setUser(u)
              navigate('/dashboard')
            })
        } else {
          setErrors({ form: data.message || 'Login failed. Please try again.' })
        }
      })
      .catch(err => {
        setErrors({ form: 'Network error. Please try again.' })
      })
      .finally(() => {
        setIsSubmitting(false)
      })
  }
  
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <div className="modal-tabs">
            <button className="modal-tab active">Login</button>
            <Link to="/signup" className="modal-tab">Sign Up</Link>
          </div>
          <button className="modal-close" onClick={() => navigate('/')}>×</button>
        </div>
        
        <div className="modal-title">Welcome Back</div>
        <div className="modal-subtitle">Login to access your account</div>
        

        
        <form className="modal-form" onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-container">
              <input 
                type="email" 
                placeholder="Enter your email"
                value={email} 
                onChange={e => handleFieldChange('email', e.target.value, setEmail)}
                onBlur={() => handleFieldBlur('email', email)}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-icon">
                <img src="/room icons/alert-circle.svg" alt="Error Icon" />
              </span>}
            </div>
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <div className="password-input-container">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={e => handleFieldChange('password', e.target.value, setPassword)}
                onBlur={() => handleFieldBlur('password', password)}
                className={errors.password ? 'error' : ''}
              />
              <button 
                type="button" 
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                <img src="/room icons/eye-slash.svg" alt="Toggle Password" />
              </button>
              {errors.password && <span className="error-icon">
                <img src="/room icons/alert-circle.svg" alt="Error Icon" />
              </span>}
            </div>
            {errors.password && <p className="error-message">{errors.password}</p>}
          </div>
          
          {errors.form && (
            <div className="form-group">
              <p className="form-error-message">{errors.form}</p>
            </div>
          )}
          
          <button 
            type="submit" 
            className="modalcontinue-btn" 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div className="modal-footer">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </div>
      </div>
    </div>
  )
}

