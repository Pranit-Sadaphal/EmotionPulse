import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './QuickMood.css'

export default function QuickMood() {
  const navigate = useNavigate()
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const moods = [
    { value: 1, emoji: '😢', label: 'Very Low', color: '#ef4444' },
    { value: 2, emoji: '😕', label: 'Low', color: '#f59e0b' },
    { value: 3, emoji: '😐', label: 'Neutral', color: '#6b7280' },
    { value: 4, emoji: '🙂', label: 'Good', color: '#10b981' },
    { value: 5, emoji: '😄', label: 'Great', color: '#3b82f6' },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedMood) return

    // In production, save to API
    const moodEntry = {
      mood: selectedMood,
      note,
      timestamp: new Date().toISOString()
    }
    
    // Save to localStorage for now
    const entries = JSON.parse(localStorage.getItem('mood_entries') || '[]')
    entries.push(moodEntry)
    localStorage.setItem('mood_entries', JSON.stringify(entries))

    setSubmitted(true)
    setTimeout(() => {
      navigate('/mood')
    }, 2000)
  }

  if (submitted) {
    return (
      <div className="quick-mood">
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h2>Mood Logged Successfully!</h2>
          <p>Your mood has been recorded. Redirecting to timeline...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="quick-mood">
      <div className="mood-header">
        <h1 className="mood-title">Quick Mood Check</h1>
        <p className="mood-subtitle">How are you feeling right now?</p>
      </div>

      <form onSubmit={handleSubmit} className="mood-form">
        <div className="mood-selector-large">
          {moods.map((mood) => (
            <button
              key={mood.value}
              type="button"
              className={`mood-option-large ${selectedMood === mood.value ? 'selected' : ''}`}
              onClick={() => setSelectedMood(mood.value)}
              style={{
                borderColor: selectedMood === mood.value ? mood.color : 'transparent',
                background: selectedMood === mood.value ? `${mood.color}10` : 'white'
              }}
            >
              <div className="mood-emoji-large">{mood.emoji}</div>
              <div className="mood-label-large">{mood.label}</div>
            </button>
          ))}
        </div>

        <div className="note-section">
          <label htmlFor="note">Add a note (optional)</label>
          <textarea
            id="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What's on your mind?"
            rows={4}
            className="mood-note"
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate('/dashboard')}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-submit"
            disabled={!selectedMood}
          >
            Log Mood
          </button>
        </div>
      </form>
    </div>
  )
}

