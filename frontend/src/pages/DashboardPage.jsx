import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, UserPlus, User, Mail, Lock, CheckCircle2, AlertCircle } from 'lucide-react'
import axios from 'axios'

export default function DashboardPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [logoutLoading, setLogoutLoading] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: ''
  })

  const handleLogout = async () => {
    setLogoutLoading(true)
    try {
      const token = localStorage.getItem('access_token')
      await axios.post('/auth/logout', {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
    } catch (e) {
      console.warn("Logout failed on server, continuing local logout")
    } finally {
      localStorage.removeItem('access_token')
      setLogoutLoading(false)
      navigate('/login', { replace: true })
    }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleCreateUser = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')
    setSuccessMsg('')
    try {
      await axios.post('/user/create', formData)
      setSuccessMsg(`User ${formData.first_name} created successfully!`)
      setFormData({ first_name: '', last_name: '', email: '', password: '' })
    } catch (err) {
      setErrorMsg(err.response?.data?.detail || 'Failed to create user.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="orb-bg">
        <div className="orb orb-1" style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)', top: '-20%', left: '80%' }}></div>
        <div className="orb orb-2" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)', bottom: '-20%', right: '80%' }}></div>
      </div>

      <div className="page-fade" style={{ maxWidth: '1000px', margin: '0 auto', padding: '48px 24px', position: 'relative', zIndex: 10 }}>
        
        {/* Header */}
        <div className="glass-card" style={{ padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-0.02em', color: '#fff' }}>Welcome to my dashboard</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14.5px', marginTop: '4px' }}>Manage your application and users</p>
          </div>
          <button onClick={handleLogout} className="btn-danger" disabled={logoutLoading}>
            {logoutLoading ? <span className="spinner" style={{ width: '14px', height: '14px' }}></span> : <LogOut size={16} />}
            Sign Out
          </button>
        </div>

        {/* Content */}
        <div className="glass-card" style={{ padding: '36px', maxWidth: '600px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', borderBottom: '1px solid var(--border)', paddingBottom: '20px' }}>
              <div style={{ width: '40px', height: '40px', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22d3ee' }}>
                <UserPlus size={20} />
              </div>
              <h2 style={{ fontSize: '18px', fontWeight: '600' }}>Create New User</h2>
            </div>
            
            {successMsg && (
              <div className="alert alert-success" style={{ marginBottom: '24px' }}>
                <CheckCircle2 size={18} />
                {successMsg}
              </div>
            )}
            {errorMsg && (
              <div className="alert alert-error" style={{ marginBottom: '24px' }}>
                <AlertCircle size={18} />
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleCreateUser} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="input-group">
                  <label>First Name</label>
                  <div style={{ position: 'relative' }}>
                    <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input type="text" name="first_name" className="input-field" style={{ paddingLeft: '44px' }} placeholder="John" value={formData.first_name} onChange={handleChange} required />
                  </div>
                </div>
                <div className="input-group">
                  <label>Last Name</label>
                  <div style={{ position: 'relative' }}>
                    <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input type="text" name="last_name" className="input-field" style={{ paddingLeft: '44px' }} placeholder="Doe" value={formData.last_name} onChange={handleChange} required />
                  </div>
                </div>
              </div>

              <div className="input-group">
                <label>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input type="email" name="email" className="input-field" style={{ paddingLeft: '44px' }} placeholder="jane@example.com" value={formData.email} onChange={handleChange} required />
                </div>
              </div>

              <div className="input-group">
                <label>Assigned Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input type="password" name="password" className="input-field" style={{ paddingLeft: '44px' }} placeholder="Create strong temporary password..." value={formData.password} onChange={handleChange} required />
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '12px' }} disabled={loading}>
                {loading ? <span className="spinner"></span> : 'Register User'}
              </button>
            </form>
        </div>

      </div>
    </>
  )
}
