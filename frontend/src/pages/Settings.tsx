import { useState } from 'react'
import { apiClient } from '../api/client'
import './Settings.css'

export default function Settings() {
  const [consentFace, setConsentFace] = useState(
    localStorage.getItem('consent_face') === 'true'
  )
  const [consentContact, setConsentContact] = useState(
    localStorage.getItem('consent_contact') === 'true'
  )
  const [deleteConfirm, setDeleteConfirm] = useState('')
  const [message, setMessage] = useState('')

  const handleConsentUpdate = async (type: 'face' | 'contact', value: boolean) => {
    try {
      // In production, make API call to update consent
      if (type === 'face') {
        setConsentFace(value)
        localStorage.setItem('consent_face', String(value))
      } else {
        setConsentContact(value)
        localStorage.setItem('consent_contact', String(value))
      }
      setMessage('Settings updated successfully')
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage('Failed to update settings')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const handleDeleteAccount = async () => {
    if (deleteConfirm !== 'DELETE') {
      setMessage('Please type DELETE to confirm')
      return
    }

    try {
      const userId = localStorage.getItem('user_id')
      if (userId) {
        await apiClient.delete(`/api/user/${userId}`)
      }
      localStorage.clear()
      window.location.href = '/onboarding'
    } catch (err: any) {
      setMessage(err.response?.data?.detail || 'Failed to delete account')
    }
  }

  return (
    <div className="settings">
      <div className="settings-header">
        <h1 className="settings-title">Settings ⚙️</h1>
        <p className="settings-subtitle">Manage your preferences and privacy</p>
      </div>

      <section className="settings-section">
        <h3>Privacy & Consent</h3>
        <div className="setting-item">
          <div className="setting-info">
            <label>Face Analysis (On-Device)</label>
            <p className="setting-description">
              Opt-in to optional face emotion analysis. All processing happens
              on your device for privacy.
            </p>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={consentFace}
              onChange={(e) => handleConsentUpdate('face', e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <div className="setting-info">
            <label>Emergency Contact Sharing</label>
            <p className="setting-description">
              Allow sharing your contact information with reviewers in case of
              crisis situations.
            </p>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={consentContact}
              onChange={(e) => handleConsentUpdate('contact', e.target.checked)}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </section>

      <section className="settings-section danger-zone">
        <h3>Danger Zone</h3>
        <div className="setting-item">
          <div className="setting-info">
            <label>Delete Account & Data</label>
            <p className="setting-description">
              Permanently delete your account and all associated data. This
              action cannot be undone.
            </p>
          </div>
          <div className="delete-section">
            <input
              type="text"
              placeholder="Type DELETE to confirm"
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              className="delete-input"
            />
            <button
              onClick={handleDeleteAccount}
              className="btn-danger"
              disabled={deleteConfirm !== 'DELETE'}
            >
              Delete Account
            </button>
          </div>
        </div>
      </section>

      {message && (
        <div className={`message ${message.includes('Failed') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="settings-footer">
        <p>
          <strong>EmotionPulse</strong> - Privacy-first mental health companion
        </p>
        <p className="version">Version 1.0.0 (MVP)</p>
      </div>
    </div>
  )
}

