import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './MoodTimeline.css'

export default function MoodTimeline() {
  const navigate = useNavigate()
  const [dateRange, setDateRange] = useState('30days')
  const [selectedSources, setSelectedSources] = useState({
    surveys: true,
    chat: true,
    faceAnalysis: true,
    manualEntry: true
  })

  // Mock data - in production, fetch from API
  const moodData = [
    { date: '2024-11-14', time: '09:00', score: 7 },
    { date: '2024-11-14', time: '12:00', score: 3 },
    { date: '2024-11-14', time: '15:00', score: 8 },
    { date: '2024-11-14', time: '18:00', score: 4 },
    { date: '2024-11-14', time: '21:00', score: 9 },
    { date: '2024-11-14', time: '23:00', score: 2 },
    { date: '2024-11-15', time: '08:00', score: 8 },
  ]

  const emotions = [
    { name: 'Joy', count: 5, icon: '😊', color: '#fbbf24' },
    { name: 'Neutral', count: 4, icon: '😐', color: '#9ca3af' },
    { name: 'Anxiety', count: 4, icon: '😰', color: '#4b5563' },
    { name: 'Sadness', count: 3, icon: '😢', color: '#3b82f6' },
    { name: 'Calm', count: 3, icon: '😌', color: '#10b981' },
    { name: 'Hopeful', count: 3, icon: '😊', color: '#ec4899' },
    { name: 'Stressed', count: 2, icon: '😓', color: '#f59e0b' },
  ]

  const averageMood = (moodData.reduce((sum, d) => sum + d.score, 0) / moodData.length).toFixed(1)
  const totalEntries = moodData.length
  const topEmotion = emotions[0]

  const maxCount = Math.max(...emotions.map(e => e.count))

  return (
    <div className="mood-timeline">
      <div className="timeline-header">
        <div>
          <h1 className="timeline-title">Your Mood Timeline</h1>
          <p className="timeline-subtitle">Track your emotional journey and discover patterns</p>
        </div>
        <button className="btn-log-mood" onClick={() => navigate('/mood/quick')}>
          ✨ Log Mood
        </button>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <div className="card-label">Average Mood</div>
          <div className="card-value">{averageMood}</div>
          <div className="card-icon">📈</div>
        </div>
        <div className="summary-card">
          <div className="card-label">Trend</div>
          <div className="card-value positive">Improving</div>
          <div className="card-icon">📈</div>
        </div>
        <div className="summary-card">
          <div className="card-label">Total Entries</div>
          <div className="card-value">{totalEntries}</div>
          <div className="card-icon">📅</div>
        </div>
        <div className="summary-card">
          <div className="card-label">Top Emotion</div>
          <div className="card-badge">{topEmotion.icon} {topEmotion.name}</div>
        </div>
      </div>

      <div className="filters-section">
        <div className="filters-header">
          <h3>🔽 Filters</h3>
        </div>
        <div className="filters-content">
          <div className="filter-group">
            <label>Date Range</label>
            <div className="date-range-buttons">
              {['7days', '30days', '3months', '6months'].map((range) => (
                <button
                  key={range}
                  className={`range-btn ${dateRange === range ? 'active' : ''}`}
                  onClick={() => setDateRange(range)}
                >
                  {range === '7days' && 'Last 7 days'}
                  {range === '30days' && 'Last 30 days'}
                  {range === '3months' && 'Last 3 months'}
                  {range === '6months' && 'Last 6 months'}
                </button>
              ))}
              <button className="custom-range-btn">
                📅 Custom Range
              </button>
            </div>
            <div className="selected-range">
              Oct 16, 2025 - Nov 15, 2025
            </div>
          </div>
          <div className="filter-group">
            <label>Data Sources</label>
            <div className="data-sources">
              {Object.entries(selectedSources).map(([key, value]) => (
                <label key={key} className="source-checkbox">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setSelectedSources({ ...selectedSources, [key]: e.target.checked })}
                  />
                  <span className="source-icon">
                    {key === 'surveys' && '📋'}
                    {key === 'chat' && '💬'}
                    {key === 'faceAnalysis' && '📷'}
                    {key === 'manualEntry' && '✏️'}
                  </span>
                  <span className="source-label">
                    {key === 'surveys' && 'Surveys'}
                    {key === 'chat' && 'Chat'}
                    {key === 'faceAnalysis' && 'Face Analysis'}
                    {key === 'manualEntry' && 'Manual Entry'}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3>📈 Mood Over Time</h3>
          </div>
          <div className="line-chart-container">
            <svg className="line-chart" viewBox="0 0 800 300">
              <defs>
                <linearGradient id="moodGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              {[0, 3, 6, 10].map((y) => (
                <line
                  key={y}
                  x1="50"
                  y1={250 - (y * 20)}
                  x2="750"
                  y2={250 - (y * 20)}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
              ))}
              {/* Y-axis labels */}
              {[0, 3, 6, 10].map((y) => (
                <text
                  key={y}
                  x="45"
                  y={255 - (y * 20)}
                  fill="#6b7280"
                  fontSize="12"
                  textAnchor="end"
                >
                  {y}
                </text>
              ))}
              {/* Area under curve */}
              <path
                d={`M 50 ${250 - (moodData[0].score * 20)} ${moodData.map((d, i) => `L ${50 + (i * 100)} ${250 - (d.score * 20)}`).join(' ')} L ${50 + ((moodData.length - 1) * 100)} 250 L 50 250 Z`}
                fill="url(#moodGradient)"
              />
              {/* Line */}
              <path
                d={`M 50 ${250 - (moodData[0].score * 20)} ${moodData.map((d, i) => `L ${50 + (i * 100)} ${250 - (d.score * 20)}`).join(' ')}`}
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Data points */}
              {moodData.map((d, i) => (
                <circle
                  key={i}
                  cx={50 + (i * 100)}
                  cy={250 - (d.score * 20)}
                  r="5"
                  fill="#8b5cf6"
                  stroke="white"
                  strokeWidth="2"
                />
              ))}
              {/* X-axis labels */}
              {moodData.map((d, i) => (
                <text
                  key={i}
                  x={50 + (i * 100)}
                  y="280"
                  fill="#6b7280"
                  fontSize="10"
                  textAnchor="middle"
                >
                  {d.time}
                </text>
              ))}
            </svg>
          </div>
        </div>

        <div className="emotion-card">
          <div className="chart-header">
            <h3>💖 Emotion Distribution</h3>
          </div>
          <div className="emotion-list">
            {emotions.map((emotion, idx) => (
              <div key={idx} className="emotion-item">
                <div className="emotion-icon">{emotion.icon}</div>
                <div className="emotion-name">{emotion.name}</div>
                <div className="emotion-count">{emotion.count}</div>
                <div className="emotion-bar-container">
                  <div
                    className="emotion-bar"
                    style={{
                      width: `${(emotion.count / maxCount) * 100}%`,
                      backgroundColor: emotion.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="insights-card">
        <div className="insights-header">
          <h3>✨ AI-Powered Insights</h3>
          <button className="btn-generate">Generate Insights</button>
        </div>
      </div>
    </div>
  )
}
