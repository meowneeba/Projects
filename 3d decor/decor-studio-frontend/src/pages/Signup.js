import { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'
import { AuthContext } from '../contexts/AuthContext'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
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
      case 'name':
        if (!value.trim()) return 'Please enter your full name'
        return null
      case 'email':
        if (!value) return 'Email is required'
        if (!validateEmail(value)) return 'Invalid email format'
        return null
      case 'password':
        if (!value) return 'Password is required'
        if (value.length < 8) return 'Password should be at least 8 characters'
        return null
      case 'confirmPassword':
        if (!value) return 'Please confirm your password'
        if (password !== value) return 'Passwords do not match'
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
    
    if (!name.trim()) {
      newErrors.name = 'Please enter your full name'
    }
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(email)) {
      newErrors.email = 'Invalid email format'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 8) {
      newErrors.password = 'Password should be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    
    setIsSubmitting(true)
    setErrors({})
    
    try {
      const res = await api('/auth/signup', {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
      })
      const data = await res.json()
      if (data.token) {
        localStorage.setItem('token', data.token)
        const meRes = await api('/auth/me', { method: 'GET' })
        const me = await meRes.json()
        setUser(me)
        navigate('/dashboard')
      } else {
        setErrors({ form: data.message || 'There was an error creating your account. Please try again.' })
      }
    } catch (err) {
      console.error('Signup error:', err)
      setErrors({ form: 'Network error. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <div className="modal-tabs">
            <Link to="/login" className="modal-tab">Login</Link>
            <button className="modal-tab active">Sign Up</button>
          </div>
          <button className="modal-close" onClick={() => navigate('/')}>×</button>
        </div>
        
        <div className="modal-title">Create Account</div>
        <div className="modal-subtitle">Sign up to get started</div>
        
        <form className="modal-form" onSubmit={submit}>
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-container">
              <input
                placeholder="Enter your name"
                value={name}
                onChange={e => handleFieldChange('name', e.target.value, setName)}
                onBlur={() => handleFieldBlur('name', name)}
                className={errors.name ? 'error' : ''}
                required
              />
              {errors.name && <span className="error-icon">
                <img src="/room icons/alert-circle.svg" alt="Error Icon" />
              </span>}
            </div>
            {errors.name && <p className="error-message">{errors.name}</p>}
          </div>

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
                required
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
                required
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

          <div className="form-group">
            <label>Confirm Password</label>
            <div className="password-input-container">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={e => handleFieldChange('confirmPassword', e.target.value, setConfirmPassword)}
                onBlur={() => handleFieldBlur('confirmPassword', confirmPassword)}
                className={errors.confirmPassword ? 'error' : ''}
                required
              />
              <button 
                type="button" 
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <img src="/room icons/eye-slash.svg" alt="Toggle Password" />
              </button>
              {errors.confirmPassword && <span className="error-icon">
                <img src="/room icons/alert-circle.svg" alt="Error Icon" />
              </span>}
            </div>
            {errors.confirmPassword && <p className="error-message">{errors.confirmPassword}</p>}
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
            {isSubmitting ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        
        <div className="modal-footer">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  )
}

