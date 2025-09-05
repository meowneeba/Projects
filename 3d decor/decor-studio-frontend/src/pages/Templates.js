import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import api from '../api'
import LoadingScreen from '../components/LoadingScreen'
import DecorStudio from './DecorStudio'

export default function Templates() {
  const [list,setList] = useState([])
  const navigate = useNavigate()
  const location = useLocation()
  
  // Get parameters from both URL and location state
  const searchParams = new URLSearchParams(location.search)
  const category = searchParams.get('category') || location.state?.category
  const size = searchParams.get('size') || location.state?.size
  const theme = searchParams.get('theme') || location.state?.theme
  const colorScheme = searchParams.get('colorScheme') || location.state?.colorScheme

  useEffect(()=>{
    // Build query string with all parameters
    const params = new URLSearchParams()
    if (category) params.append('category', category)
    if (size) params.append('size', size)
    if (theme) params.append('theme', theme)
    if (colorScheme) params.append('colorScheme', colorScheme)
    
    api(`/templates?${params.toString()}`)
      .then(r=>r.json())
      .then(setList)
  },[category, size, theme, colorScheme])

  const useTpl = (id) => {
    // Navigate to 3D view with loading flag
    navigate(`/studio?tpl=${id}&loading=true`)
  }

  return (
    <main className="container">
      <h2 className="main-title mb-30">
        Templates: {category} / {theme} / {colorScheme} / {size}
      </h2>

      <div className="features-grid">
        {list.map(t=>(
          <div key={t._id} className="feature-card template-card">
            <img src={`http://localhost:5000/${t.imagePath}`} alt={t.title}/>
            <h3>{t.title}</h3>
            <p>{t.description}</p>

            <button
              className="continue-btn btn-sm"
              onClick={()=>useTpl(t._id)}
            >
              Generate 3D View (Used {t.timesUsed} times)
            </button>
          </div>
        ))}
      </div>
    </main>
  )
}

