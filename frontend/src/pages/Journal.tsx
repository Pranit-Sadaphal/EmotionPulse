import { useState, useEffect } from 'react'
import './Journal.css'

interface JournalEntry {
  id: string
  date: string
  content: string
  mood?: number
}

export default function Journal() {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [currentEntry, setCurrentEntry] = useState('')
  const [selectedMood, setSelectedMood] = useState<number>(3)
  const [showEntryForm, setShowEntryForm] = useState(false)

  useEffect(() => {
    // Load entries from localStorage (in production, fetch from API)
    const saved = localStorage.getItem('journal_entries')
    if (saved) {
      setEntries(JSON.parse(saved))
    }
  }, [])

  const saveEntry = () => {
    if (!currentEntry.trim()) return

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      content: currentEntry,
      mood: selectedMood
    }

    const updated = [newEntry, ...entries]
    setEntries(updated)
    localStorage.setItem('journal_entries', JSON.stringify(updated))
    setCurrentEntry('')
    setShowEntryForm(false)
  }

  const deleteEntry = (id: string) => {
    const updated = entries.filter(e => e.id !== id)
    setEntries(updated)
    localStorage.setItem('journal_entries', JSON.stringify(updated))
  }

  const prompts = [
    "What are you grateful for today?",
    "What challenged you today?",
    "How did you take care of yourself?",
    "What made you smile today?",
    "What would you like to let go of?",
    "What are you looking forward to?"
  ]

  const [randomPrompt, setRandomPrompt] = useState(prompts[0])

  const getNewPrompt = () => {
    const random = prompts[Math.floor(Math.random() * prompts.length)]
    setRandomPrompt(random)
  }

  return (
    <div className="journal animate-fadeIn">
      <div className="journal-header">
        <div>
          <h2>My Journal 📔</h2>
          <p className="journal-subtitle">Express your thoughts and feelings</p>
        </div>
        <button 
          className="btn-primary"
          onClick={() => setShowEntryForm(!showEntryForm)}
        >
          {showEntryForm ? 'Cancel' : '+ New Entry'}
        </button>
      </div>

      {showEntryForm && (
        <div className="entry-form animate-fadeIn">
          <div className="prompt-section">
            <p className="prompt-label">💡 Writing Prompt</p>
            <p className="prompt-text">{randomPrompt}</p>
            <button className="prompt-btn" onClick={getNewPrompt}>
              Get New Prompt
            </button>
          </div>

          <div className="mood-selector-section">
            <label>How are you feeling?</label>
            <div className="mood-selector">
              {[1, 2, 3, 4, 5].map((mood) => (
                <button
                  key={mood}
                  className={`mood-option ${selectedMood === mood ? 'selected' : ''}`}
                  onClick={() => setSelectedMood(mood)}
                >
                  {mood === 1 && '😢'}
                  {mood === 2 && '😕'}
                  {mood === 3 && '😐'}
                  {mood === 4 && '🙂'}
                  {mood === 5 && '😄'}
                </button>
              ))}
            </div>
          </div>

          <textarea
            className="journal-textarea"
            placeholder="Write your thoughts here..."
            value={currentEntry}
            onChange={(e) => setCurrentEntry(e.target.value)}
            rows={10}
          />

          <div className="entry-actions">
            <button className="btn-secondary" onClick={() => setShowEntryForm(false)}>
              Cancel
            </button>
            <button className="btn-primary" onClick={saveEntry}>
              Save Entry
            </button>
          </div>
        </div>
      )}

      <div className="entries-list">
        {entries.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No entries yet</h3>
            <p>Start writing to track your thoughts and feelings</p>
            <button className="btn-primary" onClick={() => setShowEntryForm(true)}>
              Write Your First Entry
            </button>
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="journal-entry animate-slideIn">
              <div className="entry-header">
                <div className="entry-date">
                  <span className="date-icon">📅</span>
                  {new Date(entry.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="entry-mood">
                  {entry.mood === 1 && '😢'}
                  {entry.mood === 2 && '😕'}
                  {entry.mood === 3 && '😐'}
                  {entry.mood === 4 && '🙂'}
                  {entry.mood === 5 && '😄'}
                </div>
              </div>
              <div className="entry-content">{entry.content}</div>
              <button 
                className="delete-entry"
                onClick={() => deleteEntry(entry.id)}
                title="Delete entry"
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

