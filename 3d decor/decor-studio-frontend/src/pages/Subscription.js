import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Subscription() {
  const navigate = useNavigate()
  
  useEffect(() => {
    // Redirect to the new plans page
    navigate('/plans', { replace: true })
  }, [navigate])

  return null
}

