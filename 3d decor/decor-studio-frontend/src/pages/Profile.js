import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

export default function Profile() {
  const [user, setUser] = useState(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    api('/auth/me', { method:'GET' })
      .then(r=>r.json())
      .then(u=>{
        setUser(u)
        setName(u.name)
        setEmail(u.email)
      })
  }, [])

  if (!user) return null

  const save = () => {
    api('/auth/me', {
      method:'PUT',
      body: JSON.stringify({ name, email, password })
    }).then(()=>navigate('/dashboard'))
  }

  return (
    <div className="container">
      <h2>Edit Profile</h2>
      <div className="form-group">
        <label>Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} />
      </div>
      <div className="form-group mb-30">
        <label>Password (leave blank to keep)</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      </div>
      <button className="continue-btn" onClick={save}>Save</button>
    </div>
  )
}

