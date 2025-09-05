import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import api from '../api'

const luhn = n => {
  let sum = 0, alt = false
  for (let i = n.length - 1; i >= 0; i--) {
    let d = parseInt(n.charAt(i), 10)
    if (alt) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
    alt = !alt
  }
  return sum % 10 === 0
}

export default function Payment() {
  const navigate = useNavigate()
  const location = useLocation()
  
  // Get selected plan from URL params
  const searchParams = new URLSearchParams(location.search)
  const selectedPlan = searchParams.get('plan') || 'monthly'

  const planTitles = {
    'weekly': 'Weekly Plan',
    'monthly': 'Monthly Plan', 
    'yearly': 'Yearly Plan'
  }

  const planPrices = {
    'weekly': '€5',
    'monthly': '€15',
    'yearly': '€150'
  }

  const billingPeriods = {
    'weekly': 'Weekly',
    'monthly': 'Monthly',
    'yearly': 'Yearly'
  }

  // Calculate totals
  const subtotal = parseFloat(planPrices[selectedPlan].replace('€', ''))
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + tax

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [card, setCard] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [state, setState] = useState('')
  const [country, setCountry] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateCard = (cardNumber) => {
    const cardNum = cardNumber.replace(/\s+/g,'')
    return /^\d{13,19}$/.test(cardNum) && luhn(cardNum)
  }

  const validateExpiry = (expiry) => {
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) return false
    const [m,y] = expiry.split('/')
    const expDate = new Date(`20${y}`, Number(m))
    return expDate > new Date()
  }

  const validateField = (fieldName, value) => {
    switch (fieldName) {
      case 'firstName':
        return !value.trim() ? 'First name is required' : null
      case 'lastName':
        return !value.trim() ? 'Last name is required' : null
      case 'email':
        if (!value.trim()) return 'Email is required'
        if (!validateEmail(value)) return 'Invalid email. Please enter correct email'
        return null
      case 'card':
        if (!value.trim()) return 'Card number is required'
        if (!validateCard(value)) return 'Invalid card number'
        return null
      case 'expiry':
        if (!value.trim()) return 'Expiry date is required'
        if (!validateExpiry(value)) return 'Invalid or expired card'
        return null
      case 'cvv':
        if (!value.trim()) return 'CVV is required'
        if (!/^\d{3,4}$/.test(value)) return 'Invalid CVV'
        return null
      case 'address':
        return !value.trim() ? 'Address is required' : null
      case 'city':
        return !value.trim() ? 'City is required' : null
      case 'zipCode':
        return !value.trim() ? 'ZIP code is required' : null
      case 'state':
        return !value.trim() ? 'State is required' : null
      case 'country':
        return !value ? 'Country is required' : null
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
    let formattedValue = value
    
    // Auto-format credit card number
    if (fieldName === 'card') {
      // Remove all non-digits
      const digits = value.replace(/\D/g, '')
      // Add spaces every 4 digits
      formattedValue = digits.replace(/(\d{4})(?=\d)/g, '$1 ')
      // Limit to 19 characters (16 digits + 3 spaces)
      formattedValue = formattedValue.substring(0, 19)
    }
    
    // Auto-format expiry date
    if (fieldName === 'expiry') {
      // Remove all non-digits
      const digits = value.replace(/\D/g, '')
      // Add slash after month
      if (digits.length >= 2) {
        formattedValue = digits.substring(0, 2) + '/' + digits.substring(2, 4)
      } else {
        formattedValue = digits
      }
      // Limit to 5 characters (MM/YY)
      formattedValue = formattedValue.substring(0, 5)
    }
    
    setter(formattedValue)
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
    
    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required'
    }
    
    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required'
    }
    
    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(email)) {
      newErrors.email = 'Invalid email. Please enter correct email'
    }
    
    if (!card.trim()) {
      newErrors.card = 'Card number is required'
    } else if (!validateCard(card)) {
      newErrors.card = 'Invalid card number'
    }
    
    if (!expiry.trim()) {
      newErrors.expiry = 'Expiry date is required'
    } else if (!validateExpiry(expiry)) {
      newErrors.expiry = 'Invalid or expired card'
    }
    
    if (!cvv.trim()) {
      newErrors.cvv = 'CVV is required'
    } else if (!/^\d{3,4}$/.test(cvv)) {
      newErrors.cvv = 'Invalid CVV'
    }
    
    if (!address.trim()) {
      newErrors.address = 'Address is required'
    }
    
    if (!city.trim()) {
      newErrors.city = 'City is required'
    }
    
    if (!zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required'
    }
    
    if (!state.trim()) {
      newErrors.state = 'State is required'
    }
    
    if (!country) {
      newErrors.country = 'Country is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const submit = () => {
    if (!validateForm()) return
    
    setIsSubmitting(true)
    setErrors({})
    
    api('/subscriptions',{
      method:'POST',
      body:JSON.stringify({
        plan: selectedPlan,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        cardNumber: card.replace(/\s+/g,''),
        expiry,
        cvv,
        address: address.trim(),
        city: city.trim(),
        zipCode: zipCode.trim(),
        state: state.trim(),
        country
      })
    })
    .then(() => window.location='/dashboard')
    .catch(err => {
      setErrors({ form: 'Payment failed. Please try again.' })
    })
    .finally(() => {
      setIsSubmitting(false)
    })
  }

  return (
    <div className="container">
      <div className="main-title">Payment Information</div>
      <div className="main-subtitle">Complete your payment to activate your plan.</div>

      <div className="checkout-container">
        {/* Left column: billing form */}
        <div className="billing-form-container">
          <h2>Billing Information</h2>
          <form className="billing-form">
            <div className="form-section">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <div className="input-container">
                    <input 
                      type="text" 
                      id="firstName" 
                      value={firstName}
                      onChange={(e) => handleFieldChange('firstName', e.target.value, setFirstName)}
                      onBlur={(e) => handleFieldBlur('firstName', e.target.value)}
                      placeholder="Enter your first name"
                      className={errors.firstName ? 'error' : ''}
                      required
                    />
                    {errors.firstName && <span className="error-icon">
                      <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                    </span>}
                  </div>
                  {errors.firstName && <p className="error-message">{errors.firstName}</p>}
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <div className="input-container">
                    <input 
                      type="text" 
                      id="lastName" 
                      value={lastName}
                      onChange={(e) => handleFieldChange('lastName', e.target.value, setLastName)}
                      onBlur={(e) => handleFieldBlur('lastName', e.target.value)}
                      placeholder="Enter your last name"
                      className={errors.lastName ? 'error' : ''}
                      required
                    />
                    {errors.lastName && <span className="error-icon">
                      <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                    </span>}
                  </div>
                  {errors.lastName && <p className="error-message">{errors.lastName}</p>}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-container">
                  <input 
                    type="email" 
                    id="email" 
                    value={email}
                    onChange={(e) => handleFieldChange('email', e.target.value, setEmail)}
                    onBlur={(e) => handleFieldBlur('email', e.target.value)}
                    placeholder="Enter your email address"
                    className={errors.email ? 'error' : ''}
                    required
                  />
                  {errors.email && <span className="error-icon">
                    <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                  </span>}
                </div>
                {errors.email && <p className="error-message">{errors.email}</p>}
              </div>
            </div>

            <div className="form-section">
              <h3>Payment Method</h3>
              <div className="payment-methods">
                <div className="payment-method selected">
                  <input type="radio" id="creditCard" name="paymentMethod" value="creditCard" defaultChecked />
                  <label htmlFor="creditCard">Credit Card</label>
                </div>
              </div>

              <div className="payment-form">
                <div className="form-group">
                  <label htmlFor="cardNumber">Card Number</label>
                  <div className="input-container">
                    <input 
                      type="text" 
                      id="cardNumber" 
                      value={card}
                      onChange={(e) => handleFieldChange('card', e.target.value, setCard)}
                      onBlur={(e) => handleFieldBlur('card', e.target.value)}
                      placeholder="Enter card number (digits only)" 
                      className={errors.card ? 'error' : ''}
                      required
                    />
                    {errors.card && <span className="error-icon">
                      <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                    </span>}
                  </div>
                  {errors.card && <p className="error-message">{errors.card}</p>}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="expiryDate">Expiry Date</label>
                    <div className="input-container">
                      <input 
                        type="text" 
                        id="expiryDate" 
                        value={expiry}
                        onChange={(e) => handleFieldChange('expiry', e.target.value, setExpiry)}
                        onBlur={(e) => handleFieldBlur('expiry', e.target.value)}
                        placeholder="MM/YY (digits only)" 
                        className={errors.expiry ? 'error' : ''}
                        required
                      />
                      {errors.expiry && <span className="error-icon">
                        <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                      </span>}
                    </div>
                    {errors.expiry && <p className="error-message">{errors.expiry}</p>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="cvv">CVV</label>
                    <div className="input-container">
                      <input 
                        type="text" 
                        id="cvv" 
                        value={cvv}
                        onChange={(e) => handleFieldChange('cvv', e.target.value, setCvv)}
                        onBlur={(e) => handleFieldBlur('cvv', e.target.value)}
                        placeholder="Enter CVV (3-4 digits)" 
                        className={errors.cvv ? 'error' : ''}
                        required
                      />
                      {errors.cvv && <span className="error-icon">
                        <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                      </span>}
                    </div>
                    {errors.cvv && <p className="error-message">{errors.cvv}</p>}
                  </div>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Billing Address</h3>
              <div className="form-group">
                <label htmlFor="address">Street Address</label>
                <div className="input-container">
                  <input 
                    type="text" 
                    id="address" 
                    value={address}
                    onChange={(e) => handleFieldChange('address', e.target.value, setAddress)}
                    onBlur={(e) => handleFieldBlur('address', e.target.value)}
                    placeholder="Enter your street address"
                    className={errors.address ? 'error' : ''}
                    required
                  />
                  {errors.address && <span className="error-icon">
                    <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                  </span>}
                </div>
                {errors.address && <p className="error-message">{errors.address}</p>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <div className="input-container">
                    <input 
                      type="text" 
                      id="city" 
                      value={city}
                      onChange={(e) => handleFieldChange('city', e.target.value, setCity)}
                      onBlur={(e) => handleFieldBlur('city', e.target.value)}
                      placeholder="Enter your city"
                      className={errors.city ? 'error' : ''}
                      required
                    />
                    {errors.city && <span className="error-icon">
                      <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                    </span>}
                  </div>
                  {errors.city && <p className="error-message">{errors.city}</p>}
                </div>
                <div className="form-group">
                  <label htmlFor="zipCode">ZIP / Postal Code</label>
                  <div className="input-container">
                    <input 
                      type="text" 
                      id="zipCode" 
                      value={zipCode}
                      onChange={(e) => handleFieldChange('zipCode', e.target.value, setZipCode)}
                      onBlur={(e) => handleFieldBlur('zipCode', e.target.value)}
                      placeholder="Enter ZIP/Postal code"
                      className={errors.zipCode ? 'error' : ''}
                      required
                    />
                    {errors.zipCode && <span className="error-icon">
                      <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                    </span>}
                  </div>
                  {errors.zipCode && <p className="error-message">{errors.zipCode}</p>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="state">State/Province</label>
                  <div className="input-container">
                    <input 
                      type="text" 
                      id="state" 
                      value={state}
                      onChange={(e) => handleFieldChange('state', e.target.value, setState)}
                      onBlur={(e) => handleFieldBlur('state', e.target.value)}
                      placeholder="Enter your state/province"
                      className={errors.state ? 'error' : ''}
                      required
                    />
                    {errors.state && <span className="error-icon">
                      <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                    </span>}
                  </div>
                  {errors.state && <p className="error-message">{errors.state}</p>}
                </div>
                <div className="form-group">
                  <label htmlFor="country">Country</label>
                  <div className="input-container">
                    <select 
                      id="country" 
                      value={country}
                      onChange={(e) => handleFieldChange('country', e.target.value, setCountry)}
                      onBlur={(e) => handleFieldBlur('country', e.target.value)}
                      className={errors.country ? 'error' : ''}
                      required
                    >
                      <option value="">Select a country</option>
                      <option value="US">United States</option>
                      <option value="PK">Pakistan</option>
                      <option value="IN">India</option>
                      <option value="BR">Brazil</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="FR">France</option>
                      <option value="DE">Germany</option>
                      <option value="JP">Japan</option>
                    </select>
                    {errors.country && <span className="error-icon">
                      <img src="/room icons/alert-circle.svg" alt="Error Icon" />
                    </span>}
                  </div>
                  {errors.country && <p className="error-message">{errors.country}</p>}
                </div>
              </div>
            </div>

            {errors.form && (
              <div className="form-group">
                <p className="form-error-message">{errors.form}</p>
              </div>
            )}

            <button 
              type="button" 
              className="complete-purchase-btn" 
              onClick={submit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Processing...' : 'Complete Purchase'}
            </button>
          </form>
        </div>

        {/* Right column: order summary */}
        <div className="order-summary-container">
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-item">
              <span className="summary-label">Plan</span>
              <span className="summary-value">{planTitles[selectedPlan]}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Billing</span>
              <span className="summary-value">{billingPeriods[selectedPlan]}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-item">
              <span className="summary-label">Subtotal</span>
              <span className="summary-value">€{subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Tax</span>
              <span className="summary-value">€{tax.toFixed(2)}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-item total">
              <span className="summary-label">Total</span>
              <span className="summary-value">€{total.toFixed(2)}</span>
            </div>
            <div className="promotion-code">
              <input type="text" placeholder="Promo code" />
              <button type="button">Apply</button>
            </div>
            <div className="guarantee">
              <div className="guarantee-icon">✓</div>
              <div className="guarantee-text">
                <h3>100% Satisfaction Guarantee</h3>
                <p>If you're not completely satisfied with your subscription, we'll refund your payment within the first 14 days.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}