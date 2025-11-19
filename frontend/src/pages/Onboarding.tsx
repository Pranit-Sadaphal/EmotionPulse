import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiClient, RegisterPayload } from '../api/client'
import './Onboarding.css'

export default function Onboarding() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [consentFace, setConsentFace] = useState(false)
  const [consentContact, setConsentContact] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      const payload: RegisterPayload = { email, password }
      const response = await apiClient.post('/api/register', payload)
      const { access_token, user_id } = response.data
      localStorage.setItem('token', access_token)
      localStorage.setItem('user_id', user_id || '')
      localStorage.setItem('user_email', email)
      localStorage.setItem('consent_face', String(consentFace))
      localStorage.setItem('consent_contact', String(consentContact))
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="onboarding">
      <div className="onboarding-card">
        <h2>Welcome to EmotionPulse</h2>
        <p className="subtitle">
          Your privacy-first mental health companion
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <div className="consent-section">
            <h3>Privacy & Consent</h3>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={consentFace}
                onChange={(e) => setConsentFace(e.target.checked)}
              />
              <span>Opt-in to optional face analysis (on-device processing)</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={consentContact}
                onChange={(e) => setConsentContact(e.target.checked)}
              />
              <span>Allow emergency contact sharing (if needed)</span>
            </label>
          </div>

          {error && <div className="error">{error}</div>}

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Creating account...' : 'Get Started'}
          </button>
        </form>

        <div className="disclaimer">
          <p>
            <strong>Important:</strong> This app is not a substitute for
            professional medical advice. If you're in crisis, please contact
            emergency services immediately.
          </p>
        </div>
      </div>
    </div>
  )
}

