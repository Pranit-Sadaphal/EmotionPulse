import { useState, useEffect } from 'react'
import './Breathing.css'

type Phase = 'inhale' | 'hold' | 'exhale' | 'pause'
type Technique = 'box' | '478' | 'equal'

interface TechniqueConfig {
  name: string
  description: string
  inhale: number
  hold: number
  exhale: number
  pause: number
}

const techniques: Record<Technique, TechniqueConfig> = {
  box: {
    name: 'Box Breathing',
    description: 'Equal 4-4-4-4 pattern for calm focus',
    inhale: 4,
    hold: 4,
    exhale: 4,
    pause: 4
  },
  '478': {
    name: '4-7-8 Breathing',
    description: 'Calming technique for stress relief',
    inhale: 4,
    hold: 7,
    exhale: 8,
    pause: 0
  },
  equal: {
    name: 'Equal Breathing',
    description: 'Simple and balanced breathing',
    inhale: 4,
    hold: 0,
    exhale: 4,
    pause: 0
  }
}

export default function Breathing() {
  const [selectedTechnique, setSelectedTechnique] = useState<Technique>('box')
  const [isActive, setIsActive] = useState(false)
  const [phase, setPhase] = useState<Phase>('inhale')
  const [countdown, setCountdown] = useState(0)
  const [cycle, setCycle] = useState(0)

  const config = techniques[selectedTechnique]

  useEffect(() => {
    if (!isActive) return

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Move to next phase
          if (phase === 'inhale' && config.hold > 0) {
            setPhase('hold')
            return config.hold
          } else if (phase === 'hold' || (phase === 'inhale' && config.hold === 0)) {
            setPhase('exhale')
            return config.exhale
          } else if (phase === 'exhale' && config.pause > 0) {
            setPhase('pause')
            return config.pause
          } else {
            // Complete cycle
            setPhase('inhale')
            setCycle((c) => c + 1)
            return config.inhale
          }
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isActive, phase, config])

  const start = () => {
    setIsActive(true)
    setPhase('inhale')
    setCountdown(config.inhale)
    setCycle(0)
  }

  const stop = () => {
    setIsActive(false)
    setPhase('inhale')
    setCountdown(0)
    setCycle(0)
  }

  const getPhaseEmoji = () => {
    switch (phase) {
      case 'inhale': return '🌬️'
      case 'hold': return '⏸️'
      case 'exhale': return '💨'
      case 'pause': return '⏸️'
      default: return '🧘'
    }
  }

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale': return 'Breathe In'
      case 'hold': return 'Hold'
      case 'exhale': return 'Breathe Out'
      case 'pause': return 'Pause'
      default: return ''
    }
  }

  const getCircleSize = () => {
    if (phase === 'inhale') return '100%'
    if (phase === 'hold') return '100%'
    if (phase === 'exhale') return '60%'
    if (phase === 'pause') return '60%'
    return '80%'
  }

  return (
    <div className="breathing animate-fadeIn">
      <div className="breathing-header">
        <h2>Breathing Exercises 🧘</h2>
        <p className="breathing-subtitle">Find your calm through mindful breathing</p>
      </div>

      <div className="technique-selector">
        <h3>Choose a Technique</h3>
        <div className="technique-cards">
          {Object.entries(techniques).map(([key, tech]) => (
            <div
              key={key}
              className={`technique-card ${selectedTechnique === key ? 'selected' : ''}`}
              onClick={() => {
                setSelectedTechnique(key as Technique)
                stop()
              }}
            >
              <h4>{tech.name}</h4>
              <p>{tech.description}</p>
              <div className="technique-pattern">
                {tech.inhale}-{tech.hold > 0 && `${tech.hold}-`}{tech.exhale}
                {tech.pause > 0 && `-${tech.pause}`}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="breathing-exercise">
        <div className="exercise-container">
          <div className="breathing-circle-container">
            <div
              className={`breathing-circle ${phase}`}
              style={{
                width: getCircleSize(),
                height: getCircleSize(),
                transition: `all ${countdown}s ease-in-out`
              }}
            >
              <div className="circle-content">
                <div className="phase-emoji">{getPhaseEmoji()}</div>
                <div className="phase-text">{getPhaseText()}</div>
                <div className="countdown">{countdown}</div>
              </div>
            </div>
          </div>

          <div className="exercise-info">
            <div className="cycle-counter">
              <span>Cycle: {cycle}</span>
            </div>
            <div className="technique-info">
              <p><strong>{config.name}</strong></p>
              <p>Inhale: {config.inhale}s | Hold: {config.hold}s | Exhale: {config.exhale}s</p>
            </div>
          </div>

          <div className="exercise-controls">
            {!isActive ? (
              <button className="btn-start" onClick={start}>
                Start Exercise
              </button>
            ) : (
              <button className="btn-stop" onClick={stop}>
                Stop
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="breathing-tips">
        <h3>💡 Tips for Better Breathing</h3>
        <ul>
          <li>Sit or lie in a comfortable position</li>
          <li>Close your eyes and focus on your breath</li>
          <li>Let go of distractions and be present</li>
          <li>Practice for 5-10 minutes daily</li>
          <li>Use this exercise when feeling stressed or anxious</li>
        </ul>
      </div>
    </div>
  )
}

