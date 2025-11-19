import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

export default function Dashboard() {
  const navigate = useNavigate()
  const [greeting, setGreeting] = useState('')
  const [quickMood, setQuickMood] = useState<number | null>(null)

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Good Morning')
    else if (hour < 18) setGreeting('Good Afternoon')
    else setGreeting('Good Evening')
  }, [])

  const handleQuickMood = (mood: number) => {
    setQuickMood(mood)
    // In production, save to API
    setTimeout(() => {
      setQuickMood(null)
    }, 2000)
  }

  const quickActions = [
    {
      title: 'Quick Mood Check',
      icon: '😊',
      description: 'Log your current mood',
      color: 'var(--gradient-warm)',
      onClick: () => navigate('/mood/quick')
    },
    {
      title: 'Full Assessment',
      icon: '📋',
      description: 'Complete PHQ-9 & GAD-7',
      color: 'var(--gradient-primary)',
      onClick: () => navigate('/survey')
    },
    {
      title: 'Chat Support',
      icon: '💬',
      description: 'Talk to our AI companion',
      color: 'var(--gradient-success)',
      onClick: () => navigate('/chat')
    },
    {
      title: 'Journal Entry',
      icon: '📔',
      description: 'Write your thoughts',
      color: 'var(--gradient-secondary)',
      onClick: () => navigate('/journal')
    },
    {
      title: 'Breathing Exercise',
      icon: '🧘',
      description: 'Practice mindfulness',
      color: 'var(--gradient-cool)',
      onClick: () => navigate('/breathing')
    },
    {
      title: 'View Progress',
      icon: '📊',
      description: 'See your insights',
      color: 'var(--gradient-primary)',
      onClick: () => navigate('/insights')
    }
  ]

  const stats = [
    { label: 'This Week', value: '5', icon: '📅' },
    { label: 'Current Streak', value: '3 days', icon: '🔥' },
    { label: 'Avg Mood', value: '7.2/10', icon: '⭐' },
    { label: 'Journal Entries', value: '12', icon: '📝' }
  ]

  return (
    <div className="dashboard animate-fadeIn">
      <div className="dashboard-header">
        <div>
          <h1>{greeting}! 👋</h1>
          <p className="dashboard-subtitle">How are you feeling today?</p>
        </div>
        <div className="quick-mood-selector">
          {[1, 2, 3, 4, 5].map((mood) => (
            <button
              key={mood}
              className={`mood-btn ${quickMood === mood ? 'selected' : ''}`}
              onClick={() => handleQuickMood(mood)}
              title={`Mood ${mood}/5`}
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

      {quickMood && (
        <div className="mood-feedback animate-fadeIn">
          <p>Thanks for sharing! Your mood has been recorded. 💙</p>
        </div>
      )}

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card animate-slideIn" style={{ animationDelay: `${idx * 0.1}s` }}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          {quickActions.map((action, idx) => (
            <div
              key={idx}
              className="action-card animate-fadeIn"
              style={{ 
                animationDelay: `${idx * 0.1}s`,
                background: action.color
              }}
              onClick={action.onClick}
            >
              <div className="action-icon">{action.icon}</div>
              <div className="action-content">
                <h3>{action.title}</h3>
                <p>{action.description}</p>
              </div>
              <div className="action-arrow">→</div>
            </div>
          ))}
        </div>
      </div>

      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">📋</div>
            <div className="activity-content">
              <p><strong>Completed Assessment</strong></p>
              <p className="activity-time">2 hours ago</p>
            </div>
            <div className="activity-badge risk-low">Low Risk</div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">💬</div>
            <div className="activity-content">
              <p><strong>Chat Session</strong></p>
              <p className="activity-time">Yesterday</p>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">📔</div>
            <div className="activity-content">
              <p><strong>Journal Entry</strong></p>
              <p className="activity-time">2 days ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

