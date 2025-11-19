import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiClient, SurveyPayload, SurveyResponse } from '../api/client'
import './Survey.css'

const PHQ9_QUESTIONS = [
  'Little interest or pleasure in doing things',
  'Feeling down, depressed, or hopeless',
  'Trouble falling or staying asleep, or sleeping too much',
  'Feeling tired or having little energy',
  'Poor appetite or overeating',
  'Feeling bad about yourself or that you are a failure',
  'Trouble concentrating on things',
  'Moving or speaking so slowly that others could have noticed, or being so fidgety or restless',
  'Thoughts that you would be better off dead or of hurting yourself',
]

const GAD7_QUESTIONS = [
  'Feeling nervous, anxious, or on edge',
  'Not being able to stop or control worrying',
  'Worrying too much about different things',
  'Trouble relaxing',
  'Being so restless that it is hard to sit still',
  'Becoming easily annoyed or irritable',
  'Feeling afraid, as if something awful might happen',
]

export default function Survey() {
  const navigate = useNavigate()
  const [phq9, setPhq9] = useState<number[]>(new Array(9).fill(0))
  const [gad7, setGad7] = useState<number[]>(new Array(7).fill(0))
  const [sleepHours, setSleepHours] = useState(7.5)
  const [freeText, setFreeText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<SurveyResponse | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [assessmentType, setAssessmentType] = useState<'phq9' | 'gad7' | 'combined' | null>(null)

  const handlePhq9Change = (index: number, value: number) => {
    const newPhq9 = [...phq9]
    newPhq9[index] = value
    setPhq9(newPhq9)
  }

  const handleGad7Change = (index: number, value: number) => {
    const newGad7 = [...gad7]
    newGad7[index] = value
    setGad7(newGad7)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const userId = localStorage.getItem('user_id') || 'temp-user-id'

    try {
      const payload: SurveyPayload = {
        user_id: userId,
        phq9,
        gad7,
        sleep_hours: sleepHours,
        free_text: freeText,
      }

      const response = await apiClient.post<SurveyResponse>('/api/survey', payload)
      setResult(response.data)
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to submit survey')
    } finally {
      setLoading(false)
    }
  }

  if (result) {
    return (
      <div className="survey-result">
        <h2>Your Assessment Results</h2>
        <div className={`risk-card risk-${result.risk.category}`}>
          <h3>Risk Level: {result.risk.category.toUpperCase()}</h3>
          <p className="risk-score">Score: {result.risk.score.toFixed(1)}/100</p>
          <div className="risk-reasons">
            <h4>Key Factors:</h4>
            <ul>
              {result.risk.reasons.map((reason, idx) => (
                <li key={idx}>{reason}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="recommendations">
          <h4>Recommended Next Steps:</h4>
          {result.risk.category === 'high' && (
            <div className="alert alert-high">
              <p>
                <strong>Please seek immediate professional help.</strong> If
                you're in crisis, contact emergency services or a crisis
                hotline.
              </p>
            </div>
          )}
          {result.risk.category === 'moderate' && (
            <p>Consider speaking with a mental health professional.</p>
          )}
          {result.risk.category === 'low' && (
            <p>Continue monitoring your mood and reach out if needed.</p>
          )}
        </div>
        <div className="result-actions">
          <button onClick={() => navigate('/chat')} className="btn-primary">
            Talk to Chatbot
          </button>
          <button onClick={() => navigate('/mood')} className="btn-secondary">
            View Mood Timeline
          </button>
          <button
            onClick={() => {
              setResult(null)
              setPhq9(new Array(9).fill(0))
              setGad7(new Array(7).fill(0))
              setFreeText('')
            }}
            className="btn-secondary"
          >
            Take Another Survey
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="survey">
      <div className="survey-header">
        <div>
          <h1 className="survey-title">Mental Health Assessments</h1>
          <p className="survey-subtitle">
            Evidence-based screening tools to track your mental wellness.
          </p>
        </div>
      </div>

      {!showForm && !result && (
        <div className="assessment-cards">
          <div className="assessment-card">
            <div className="card-icon-wrapper" style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)' }}>
              <div className="card-icon">📋</div>
            </div>
            <div className="card-content">
              <div className="card-badge">PHQ-9</div>
              <h3>Depression Screening</h3>
              <p>Patient Health Questionnaire - 9 items to assess depression severity.</p>
              <div className="card-meta">
                <span>⏱️ 2-3 minutes</span>
              </div>
              <button className="btn-start-assessment" onClick={() => {
                setAssessmentType('phq9')
                setShowForm(true)
              }}>
                Start Assessment
              </button>
            </div>
          </div>

          <div className="assessment-card">
            <div className="card-icon-wrapper" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
              <div className="card-icon">🧠</div>
            </div>
            <div className="card-content">
              <div className="card-badge">GAD-7</div>
              <h3>Anxiety Screening</h3>
              <p>Generalized Anxiety Disorder - 7 items to measure anxiety symptoms.</p>
              <div className="card-meta">
                <span>⏱️ 2-3 minutes</span>
              </div>
              <button className="btn-start-assessment" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #8b5cf6 100%)' }} onClick={() => {
                setAssessmentType('gad7')
                setShowForm(true)
              }}>
                Start Assessment
              </button>
            </div>
          </div>

          <div className="assessment-card">
            <div className="card-icon-wrapper" style={{ background: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' }}>
              <div className="card-icon">⭐</div>
            </div>
            <div className="card-content">
              <div className="card-badge">Combined Assessment</div>
              <h3>Complete Mental Health Check</h3>
              <p>Both PHQ-9 and GAD-7 for comprehensive screening.</p>
              <div className="card-meta">
                <span>⏱️ 5-6 minutes</span>
              </div>
              <button className="btn-start-assessment" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #30cfd0 100%)' }} onClick={() => {
                setAssessmentType('combined')
                setShowForm(true)
              }}>
                Start Assessment
              </button>
            </div>
          </div>
        </div>
      )}

      {!showForm && !result && (
        <div className="important-info">
          <div className="info-icon">ℹ️</div>
          <div className="info-content">
            <h4>Important Information</h4>
            <ul>
              <li>These assessments are screening tools, not diagnostic instruments</li>
              <li>Results should be discussed with a healthcare professional</li>
              <li>If you're experiencing a crisis, please call 988 immediately</li>
              <li>All responses are confidential and stored securely</li>
            </ul>
          </div>
        </div>
      )}

      {(showForm || result) && (
        <div className="survey-form-container">
          {!result && (
            <>
              <div className="form-header">
                <button className="btn-back" onClick={() => {
                  setShowForm(false)
                  setAssessmentType(null)
                }}>
                  ← Back to Assessments
                </button>
                <h2>Mental Health Assessment</h2>
                <p className="survey-intro">
                  Please answer the following questions honestly. Your responses are
                  private and will be used to provide personalized support.
                </p>
              </div>
            </>
          )}

      <form onSubmit={handleSubmit}>
        {(assessmentType === 'phq9' || assessmentType === 'combined') && (
        <section className="survey-section">
          <h3>PHQ-9 (Depression Screening)</h3>
          <p className="section-instructions">
            Over the last 2 weeks, how often have you been bothered by:
          </p>
          {PHQ9_QUESTIONS.map((question, idx) => (
            <div key={idx} className="question">
              <label>{question}</label>
              <div className="radio-group">
                {[0, 1, 2, 3].map((value) => (
                  <label key={value} className="radio-option">
                    <input
                      type="radio"
                      name={`phq9-${idx}`}
                      value={value}
                      checked={phq9[idx] === value}
                      onChange={() => handlePhq9Change(idx, value)}
                    />
                    <span>
                      {value === 0
                        ? 'Not at all'
                        : value === 1
                        ? 'Several days'
                        : value === 2
                        ? 'More than half the days'
                        : 'Nearly every day'}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </section>
        )}

        {(assessmentType === 'gad7' || assessmentType === 'combined') && (
        <section className="survey-section">
          <h3>GAD-7 (Anxiety Screening)</h3>
          <p className="section-instructions">
            Over the last 2 weeks, how often have you been bothered by:
          </p>
          {GAD7_QUESTIONS.map((question, idx) => (
            <div key={idx} className="question">
              <label>{question}</label>
              <div className="radio-group">
                {[0, 1, 2, 3].map((value) => (
                  <label key={value} className="radio-option">
                    <input
                      type="radio"
                      name={`gad7-${idx}`}
                      value={value}
                      checked={gad7[idx] === value}
                      onChange={() => handleGad7Change(idx, value)}
                    />
                    <span>
                      {value === 0
                        ? 'Not at all'
                        : value === 1
                        ? 'Several days'
                        : value === 2
                        ? 'More than half the days'
                        : 'Nearly every day'}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </section>
        )}

        {(assessmentType === 'combined' || assessmentType === 'phq9' || assessmentType === 'gad7') && (
        <section className="survey-section">
          <h3>Additional Information</h3>
          <div className="form-group">
            <label htmlFor="sleep">Average hours of sleep per night</label>
            <input
              type="number"
              id="sleep"
              min="0"
              max="24"
              step="0.5"
              value={sleepHours}
              onChange={(e) => setSleepHours(parseFloat(e.target.value))}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="freeText">
              How are you feeling today? (Optional)
            </label>
            <textarea
              id="freeText"
              rows={5}
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              placeholder="Share anything you'd like..."
            />
          </div>
        </section>
        )}

        {error && <div className="error">{error}</div>}

        {(assessmentType === 'combined' || assessmentType === 'phq9' || assessmentType === 'gad7') && (
          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Submitting...' : 'Submit Assessment'}
          </button>
        )}
      </form>
        </div>
      )}
    </div>
  )
}

