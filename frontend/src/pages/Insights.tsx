import { useState } from 'react'
import './Insights.css'

export default function Insights() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month')

  // Mock data - in production, fetch from API
  const moodData = {
    week: [6.5, 7.2, 6.8, 7.5, 7.0, 6.3, 7.8],
    month: [6.2, 6.5, 6.8, 7.0, 6.7, 7.2, 7.5, 6.9, 7.1, 7.3, 6.8, 7.0, 6.5, 7.2, 6.9, 7.4, 7.1, 6.7, 7.3, 7.0, 6.8, 7.2, 7.5, 7.1, 6.9, 7.3, 7.0, 7.2, 6.8, 7.4],
    year: [6.0, 6.2, 6.5, 6.8, 7.0, 7.2, 7.0, 6.8, 7.1, 7.3, 7.2, 7.0]
  }

  const currentData = moodData[timeRange]
  const average = (currentData.reduce((a, b) => a + b, 0) / currentData.length).toFixed(1)
  const max = Math.max(...currentData).toFixed(1)
  const min = Math.min(...currentData).toFixed(1)
  const trend = currentData[currentData.length - 1] > currentData[0] ? 'up' : 'down'

  const insights = [
    {
      title: 'Mood Stability',
      value: 'Good',
      description: 'Your mood has been relatively stable',
      icon: '📈',
      color: 'var(--success)'
    },
    {
      title: 'Engagement',
      value: '85%',
      description: 'You\'ve been consistent with check-ins',
      icon: '🔥',
      color: 'var(--warning)'
    },
    {
      title: 'Improvement',
      value: '+12%',
      description: 'Positive trend over time',
      icon: '✨',
      color: 'var(--info)'
    },
    {
      title: 'Best Day',
      value: 'Friday',
      description: 'You tend to feel better on weekends',
      icon: '🎉',
      color: 'var(--secondary)'
    }
  ]

  const recommendations = [
    'Continue your daily mood tracking',
    'Try the breathing exercises when feeling stressed',
    'Journal more frequently to identify patterns',
    'Maintain your current routine - it\'s working well!'
  ]

  return (
    <div className="insights animate-fadeIn">
      <div className="insights-header">
        <div>
          <h2>Your Insights 📊</h2>
          <p className="insights-subtitle">Track your progress and patterns</p>
        </div>
        <div className="time-range-selector">
          {(['week', 'month', 'year'] as const).map((range) => (
            <button
              key={range}
              className={`range-btn ${timeRange === range ? 'active' : ''}`}
              onClick={() => setTimeRange(range)}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="stats-overview">
        <div className="stat-box">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <div className="stat-label">Average Mood</div>
            <div className="stat-value">{average}/10</div>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-icon">⬆️</div>
          <div className="stat-info">
            <div className="stat-label">Highest</div>
            <div className="stat-value">{max}/10</div>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-icon">⬇️</div>
          <div className="stat-info">
            <div className="stat-label">Lowest</div>
            <div className="stat-value">{min}/10</div>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-icon">{trend === 'up' ? '📈' : '📉'}</div>
          <div className="stat-info">
            <div className="stat-label">Trend</div>
            <div className={`stat-value ${trend === 'up' ? 'positive' : 'negative'}`}>
              {trend === 'up' ? '↑ Improving' : '↓ Declining'}
            </div>
          </div>
        </div>
      </div>

      <div className="chart-section">
        <h3>Mood Over Time</h3>
        <div className="chart-container">
          <div className="chart-bars">
            {currentData.map((value, idx) => {
              const height = (value / 10) * 100
              return (
                <div key={idx} className="chart-bar-wrapper">
                  <div
                    className="chart-bar"
                    style={{ height: `${height}%` }}
                    title={`Day ${idx + 1}: ${value}/10`}
                  />
                  <div className="chart-label">
                    {timeRange === 'week' ? ['S', 'M', 'T', 'W', 'T', 'F', 'S'][idx] : idx + 1}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="insights-grid">
        {insights.map((insight, idx) => (
          <div key={idx} className="insight-card animate-slideIn" style={{ animationDelay: `${idx * 0.1}s` }}>
            <div className="insight-icon" style={{ background: `${insight.color}20` }}>
              {insight.icon}
            </div>
            <div className="insight-content">
              <h4>{insight.title}</h4>
              <div className="insight-value" style={{ color: insight.color }}>
                {insight.value}
              </div>
              <p>{insight.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="recommendations-section">
        <h3>💡 Recommendations</h3>
        <div className="recommendations-list">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="recommendation-item">
              <span className="rec-icon">✓</span>
              <span>{rec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

