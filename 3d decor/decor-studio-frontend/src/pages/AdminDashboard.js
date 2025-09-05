import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [tpls, setTpls] = useState([])
  const [users, setUsers] = useState([])
  const [subscriptions, setSubscriptions] = useState([])
  const [projects, setProjects] = useState([])
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    api('/admin/stats').then(r => r.json()).then(setStats)
    api('/admin/templates').then(r => r.json()).then(setTpls)
    api('/admin/users').then(r => r.json()).then(setUsers)
    api('/admin/subscriptions').then(r => r.json()).then(setSubscriptions)
    api('/admin/projects').then(r => r.json()).then(setProjects)
  }, [])

  const del = id =>
    api(`/admin/templates/${id}`, { method:'DELETE' })
      .then(() => setTpls(tpls.filter(t => t._id !== id)))

  if (!stats) return null

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  const getSubscriptionStatus = (user) => {
    if (!user.subscription || !user.subscription.plan) {
      return 'Trial'
    }
    const now = new Date()
    const endDate = new Date(user.subscription.endDate)
    return endDate > now ? 'Active' : 'Expired'
  }

  return (
    <div className="container">
      <h2>Admin Panel</h2>
      
      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>${stats.totalRevenue?.toLocaleString() || 0}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>${stats.monthlyRevenue?.toLocaleString() || 0}</h3>
            <p>Monthly Revenue</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{stats.activeUsers}</h3>
            <p>Active Users</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎨</div>
          <div className="stat-content">
            <h3>{stats.totalProjects}</h3>
            <p>Total Projects</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>{stats.totalUses}</h3>
            <p>Template Uses</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💳</div>
          <div className="stat-content">
            <h3>{stats.totalSales}</h3>
            <p>Total Sales</p>
          </div>
        </div>
      </div>

      <div className="admin-actions">
        <Link to="/admin/add" className="continue-btn">Add Template</Link>
      </div>

      {/* Tab Navigation */}
      <div className="admin-tabs">
        <button 
          className={`admin-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`admin-tab ${activeTab === 'templates' ? 'active' : ''}`}
          onClick={() => setActiveTab('templates')}
        >
          Templates
        </button>
        <button 
          className={`admin-tab ${activeTab === 'projects' ? 'active' : ''}`}
          onClick={() => setActiveTab('projects')}
        >
          Projects
        </button>
        <button 
          className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button 
          className={`admin-tab ${activeTab === 'subscriptions' ? 'active' : ''}`}
          onClick={() => setActiveTab('subscriptions')}
        >
          Subscriptions
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          <h3 className="mt-20">Recent Activity</h3>
          <div className="overview-grid">
            <div className="overview-section">
              <h4>Recent Projects</h4>
              <div className="recent-projects">
                {projects.slice(0, 5).map(project => (
                  <div key={project._id} className="recent-project-item">
                    <img 
                      src={`http://localhost:5000/${project.templateId?.imagePath}`} 
                      alt={project.templateId?.title}
                      className="project-thumbnail"
                    />
                    <div className="project-info">
                      <p><strong>{project.templateId?.title}</strong></p>
                      <p className="small-text">by {project.userId?.name}</p>
                      <p className="small-text">{formatDate(project.lastAccessed)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="overview-section">
              <h4>Recent Users</h4>
              <div className="recent-users">
                {users.slice(0, 5).map(user => (
                  <div key={user._id} className="recent-user-item">
                    <div className="user-avatar">{user.name?.charAt(0)}</div>
                    <div className="user-info">
                      <p><strong>{user.name}</strong></p>
                      <p className="small-text">{user.email}</p>
                      <p className="small-text">Joined {formatDate(user.createdAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Templates Tab */}
      {activeTab === 'templates' && (
        <div>
          <h3 className="mt-20">Templates</h3>
          <div className="features-grid admin-grid">
            {tpls.map(t => (
              <div key={t._id} className="feature-card template-card">
                <img src={`http://localhost:5000/${t.imagePath}`} alt={t.title}/>
                <h3>{t.title}</h3>
                <p>{t.description}</p>
                <p className="template-uses">Used {t.timesUsed} times</p>

                <div className="btn-row">
                  <Link to={`/admin/edit/${t._id}`} className="continue-btn btn-sm">Edit</Link>
                  <button className="danger-btn btn-sm" onClick={()=>del(t._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div>
          <h3 className="mt-20">User Projects ({projects.length})</h3>
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Template</th>
                  <th>Category</th>
                  <th>Size</th>
                  <th>Theme</th>
                  <th>Last Accessed</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {projects.map(project => (
                  <tr key={project._id}>
                    <td>
                      <div>
                        <div>{project.userId?.name || 'Unknown'}</div>
                        <div className="small-text">{project.userId?.email || 'No email'}</div>
                      </div>
                    </td>
                    <td>
                      <div className="template-info-cell">
                        <img 
                          src={`http://localhost:5000/${project.templateId?.imagePath}`} 
                          alt={project.templateId?.title}
                          className="template-thumbnail"
                        />
                        <span>{project.templateId?.title || 'Unknown Template'}</span>
                      </div>
                    </td>
                    <td>{project.templateId?.category || 'N/A'}</td>
                    <td>{project.templateId?.size || 'N/A'}</td>
                    <td>{project.templateId?.theme || 'N/A'}</td>
                    <td>{formatDate(project.lastAccessed)}</td>
                    <td>
                      <span className={`status-badge ${project.status === 'active' ? 'active' : 'inactive'}`}>
                        {project.status || 'Active'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div>
          <h3 className="mt-20">Users ({users.length})</h3>
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Trial Uses</th>
                  <th>Subscription</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`status-badge ${getSubscriptionStatus(user).toLowerCase()}`}>
                        {getSubscriptionStatus(user)}
                      </span>
                    </td>
                    <td>{user.trialUses || 0}/5</td>
                    <td>
                      {user.subscription?.plan ? (
                        <div>
                          <div>{user.subscription.plan}</div>
                          <div className="small-text">
                            {user.subscription.usesRemaining} uses left
                          </div>
                        </div>
                      ) : (
                        'No subscription'
                      )}
                    </td>
                    <td>{formatDate(user.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Subscriptions Tab */}
      {activeTab === 'subscriptions' && (
        <div>
          <h3 className="mt-20">Subscriptions ({subscriptions.length})</h3>
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Plan</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Status</th>
                  <th>Address</th>
                </tr>
              </thead>
              <tbody>
                {subscriptions.map(sub => (
                  <tr key={sub._id}>
                    <td>
                      <div>
                        <div>{sub.user?.name || 'Unknown'}</div>
                        <div className="small-text">{sub.user?.email || 'No email'}</div>
                      </div>
                    </td>
                    <td>
                      <span className="plan-badge">{sub.plan}</span>
                    </td>
                    <td>{formatDate(sub.startDate)}</td>
                    <td>{formatDate(sub.endDate)}</td>
                    <td>
                      <span className={`status-badge ${new Date(sub.endDate) > new Date() ? 'active' : 'expired'}`}>
                        {new Date(sub.endDate) > new Date() ? 'Active' : 'Expired'}
                      </span>
                    </td>
                    <td>{sub.address || 'No address'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

