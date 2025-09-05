import { useEffect, useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext'
import api from '../api'

export default function UserDashboard() {
  const { user: authUser, setUser: setAuthUser } = useContext(AuthContext)
  const [user, setUser] = useState(undefined)
  const [activeTab, setActiveTab] = useState('billing')
  const [showEditModal, setShowEditModal] = useState(false)
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')
  const [editPassword, setEditPassword] = useState('')
  const [profileImage, setProfileImage] = useState(null)
  const [previewImage, setPreviewImage] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [projects, setProjects] = useState([])
  const [loadingProjects, setLoadingProjects] = useState(false)
  const [showCancelPopover, setShowCancelPopover] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (authUser) {
      if (authUser.role === 'admin') {
        navigate('/admin', { replace: true })
        return
      }
      setUser(authUser)
      setEditName(authUser.name)
      setEditEmail(authUser.email)
    }
  }, [authUser, navigate])

  useEffect(() => {
    if (activeTab === 'projects' && user) {
      loadProjects()
    }
  }, [activeTab, user])

  const loadProjects = async () => {
    setLoadingProjects(true)
    try {
      const response = await api('/projects/user')
      const projectsData = await response.json()
      setProjects(projectsData)
    } catch (error) {
      console.error('Error loading projects:', error)
    } finally {
      setLoadingProjects(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  const getProfileImage = () => {
    if (user?.profileImage) {
      return `http://localhost:5000${user.profileImage}`
    }
    return "/profile image/anime.jpg"
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setProfileImage(file)
      const reader = new FileReader()
      reader.onload = (e) => setPreviewImage(e.target.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSaveProfile = () => {
    if (isSaving) return
    
    setIsSaving(true)
    const formData = new FormData()
    formData.append('name', editName)
    formData.append('email', editEmail)
    if (editPassword) formData.append('password', editPassword)
    if (profileImage) formData.append('profileImage', profileImage)

    api('/auth/me', {
      method: 'PUT',
      body: formData
    }).then(res => res.json()).then(updatedUserData => {
      console.log('Profile update successful:', updatedUserData)
      const updatedUser = { 
        ...user, 
        ...updatedUserData
      }
      setUser(updatedUser)
      setAuthUser(updatedUser)
      
      // Dispatch event to notify Header component about profile image update
      if (updatedUserData.profileImage) {
        const fullImageUrl = `http://localhost:5000${updatedUserData.profileImage}`
        console.log('Dispatching profile image update event:', fullImageUrl)
        window.dispatchEvent(new CustomEvent('profileImageUpdated', {
          detail: { profileImage: fullImageUrl }
        }))
      }
      
      setShowEditModal(false)
      setEditPassword('')
      setProfileImage(null)
      setPreviewImage('')
      setIsSaving(false)
    }).catch(error => {
      console.error('Error saving profile:', error)
      setIsSaving(false)
    })
  }

  if (user === undefined) return null

  const plan = user.subscription?.plan
  const trialStart = new Date(user.trialStarts).getTime()
  const trialEnd = trialStart + 5 * 24 * 60 * 60 * 1000
  const daysLeft = plan ? 0 : Math.max(0, Math.ceil((trialEnd - Date.now()) / 86400000))
  const trialUsesLeft = plan ? 0 : Math.max(0, 5 - (user.trialUses || 0))

  return (
    <div className="container">
      {/* User Profile Section */}
      <div className="user-profile-section">
        <div className="profile-info">
          <img src={getProfileImage()} alt="Profile" className="profile-picture" />
          <div className="user-details">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p className="member-since">Member since {formatDate(user.createdAt)}</p>
            {!plan && (
              <div className="trial-status">
                <p className="trial-info">
                  <strong>Free Trial:</strong> {trialUsesLeft} of 5 designs remaining
                </p>
                {trialUsesLeft === 0 && (
                  <p className="trial-expired">Trial expired. <button 
                    className="upgrade-link" 
                    onClick={() => navigate('/plans')}
                  >
                    Upgrade to continue
                  </button></p>
                )}
              </div>
            )}
          </div>
        </div>
        <button 
          className="edit-profile-btn"
          onClick={() => setShowEditModal(true)}
        >
          Edit Profile
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="dashboard-tabs">
        <button 
          className={`dashboard-tab ${activeTab === 'billing' ? 'active' : ''}`}
          onClick={() => setActiveTab('billing')}
        >
          Billing
        </button>
        <button 
          className={`dashboard-tab ${activeTab === 'projects' ? 'active' : ''}`}
          onClick={() => setActiveTab('projects')}
        >
          Projects
        </button>
      </div>

      {/* Billing Tab */}
      {activeTab === 'billing' && (
        <div className="dashboard-tab-content">
          <h3>Billing History</h3>
          {plan ? (
            <div className="dashboard-billing-card">
              <div className="billing-header">
                <h4>Current Subscription</h4>
                <span className="plan-badge">{plan}</span>
              </div>
              <div className="billing-details">
                <p><strong>Plan:</strong> {plan}</p>
                <p><strong>Start Date:</strong> {formatDate(user.subscription.startDate)}</p>
                <p><strong>End Date:</strong> {formatDate(user.subscription.endDate)}</p>
                <p><strong>Uses Remaining:</strong> {user.subscription.usesRemaining}</p>
              </div>
              <div className="billing-actions">
                <button 
                  className="danger-btn"
                  onClick={() => setShowCancelPopover(true)}
                >
                  Cancel Plan
                </button>
              </div>
            </div>
          ) : (
            <div className="dashboard-billing-card">
              <div className="billing-header">
                <h4>Free Trial</h4>
                <span className="plan-badge trial">Trial</span>
              </div>
              <div className="billing-details">
                <p><strong>Trial Uses:</strong> {user.trialUses || 0}/5</p>
                <p><strong>Trials Remaining:</strong> {trialUsesLeft}</p>
                {daysLeft > 0 && (
                  <p><strong>Trial Expires:</strong> {daysLeft} days left</p>
                )}
                <p><strong>Status:</strong> {trialUsesLeft > 0 ? 'Active' : 'Expired'}</p>
              </div>
              <div className="trial-actions">
                <button 
                  className="continue-btn"
                  onClick={() => navigate('/plans')}
                >
                  Upgrade to Premium
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div className="dashboard-tab-content">
          <h3>My Projects</h3>
          {loadingProjects ? (
            <div className="loading-projects">
              <p>Loading projects...</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="no-projects">
              <p>No projects yet. Start by viewing some templates!</p>
            </div>
          ) : (
            <div className="projects-grid">
              {projects.filter(project => project.templateId).map((project) => (
                <div key={project._id} className="project-card">
                  <div className="project-image">
                    <img 
                      src={`http://localhost:5000/${project.templateId.imagePath}`} 
                      alt={project.templateId.title}
                    />
                  </div>
                  <div className="project-info">
                    <h4>{project.title}</h4>
                    <p className="project-category">{project.templateId.category}</p>
                    <p className="project-size">{project.templateId.size}</p>
                    <p className="project-theme">{project.templateId.theme}</p>
                    <p className="project-date">Last accessed: {formatDate(project.lastAccessed)}</p>
                  </div>
                  <div className="project-actions">
                    <button 
                      className="edit-project-btn"
                      onClick={() => navigate('/category', { 
                        state: { 
                          projectData: {
                            projectId: project._id,
                            templateId: project.templateId._id,
                            category: project.templateId.category,
                            size: project.templateId.size,
                            theme: project.templateId.theme,
                            colorScheme: project.templateId.colorScheme
                          }
                        }
                      })}
                    >
                      Edit Project
                    </button>
                  </div>
                </div>
              ))}
              {projects.filter(project => project.templateId).length === 0 && (
                <div className="no-projects-message">
                  <p>No projects found. Start creating your first design!</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Cancel Subscription Popover */}
      {showCancelPopover && (
        <div className="popover-overlay" onClick={() => setShowCancelPopover(false)}>
          <div className="cancel-popover" onClick={(e) => e.stopPropagation()}>
            <div className="popover-header">
              <h3>Cancel Subscription</h3>
              <button 
                className="popover-close"
                onClick={() => setShowCancelPopover(false)}
              >
                ×
              </button>
            </div>
            <div className="popover-content">
              <p>Are you sure you want to cancel your subscription?</p>
              <p className="warning-text">
                <strong>Warning:</strong> You will lose access to premium features at the end of your current billing period.
              </p>
              <div className="popover-actions">
                <button 
                  className="secondary-btn"
                  onClick={() => setShowCancelPopover(false)}
                >
                  Keep Subscription
                </button>
                <button 
                  className="danger-btn"
                  onClick={() => {
                    // TODO: Implement cancel subscription API call
                    alert('Subscription cancellation feature will be implemented soon.')
                    setShowCancelPopover(false)
                  }}
                >
                  Cancel Subscription
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit Profile</h3>
              <button className="modal-close" onClick={() => setShowEditModal(false)}>×</button>
            </div>
            
            <div className="modal-form">
              <div className="form-group">
                <label>Profile Image</label>
                <div className="profile-upload-section">
                  <img 
                    src={previewImage || getProfileImage()} 
                    alt="Profile Preview" 
                    className="profile-upload-preview"
                  />
                  <div className="upload-controls">
                    <input
                      type="file"
                      id="profile-image"
                      accept="image/png,image/jpeg,image/jpg"
                      onChange={handleImageChange}
                      style={{ display: 'none' }}
                    />
                    <label htmlFor="profile-image" className="upload-btn">
                      Upload Image
                    </label>
                    <p className="upload-hint">Upload PNG, JPEG format</p>
                  </div>
                </div>
              </div>
              
              <div className="form-group">
                <label>Full Name</label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>
              
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>
              
              <div className="form-group">
                <label>New Password (leave blank to keep current)</label>
                <input
                  type="password"
                  value={editPassword}
                  onChange={(e) => setEditPassword(e.target.value)}
                  placeholder="Enter new password"
                />
              </div>
              
              <div className="modal-actions">
                <button 
                  className="continue-btn"
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

