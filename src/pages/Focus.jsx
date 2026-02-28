import { useState, useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import './Focus.css'

function Focus() {
  const navigate = useNavigate()
  const [stage, setStage] = useState('setup') // setup, focusing, complete
  const [task, setTask] = useState('')
  const [duration, setDuration] = useState(15)
  const [timeLeft, setTimeLeft] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [distractions, setDistractions] = useState([])
  const [currentDistraction, setCurrentDistraction] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    if (stage === 'focusing' && !isPaused && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setStage('complete')
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [stage, isPaused, timeLeft])

  const startFocus = () => {
    if (!task.trim()) return
    setTimeLeft(duration * 60)
    setStage('focusing')
  }

  const addDistraction = () => {
    if (currentDistraction.trim()) {
      setDistractions([...distractions, currentDistraction])
      setCurrentDistraction('')
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if (stage === 'setup') {
    return (
      <div className="focus-container">
        <Helmet>
          <title>ADHD Focus Timer Free: Stay Focused Without Overwhelm | Tiny Steps</title>
          <meta name="description" content="A gentle focus timer designed for ADHD brains. Pick one small task, set a timer, and give yourself permission to just do that one thing." />
          <meta property="og:title" content="ADHD Focus Timer Free | Tiny Steps" />
          <meta property="og:description" content="A gentle focus timer designed for ADHD brains. Pick one task, set a timer, stay focused." />
          <meta property="og:url" content="https://tinysteps.app/focus" />
          <link rel="canonical" href="https://tinysteps.app/focus" />
        </Helmet>
        <div className="page-hero">
          <img
            src="https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=1600&q=80"
            alt=""
            className="page-hero-img"
          />
          <div className="page-hero-overlay"></div>
          <div className="page-hero-content">
            <h1 className="focus-title">现在你只想做哪一件小事？</h1>
          </div>
        </div>

        <div className="focus-body">
          <input
            type="text"
            className="focus-input"
            placeholder="例：把桌上的垃圾丢掉"
            maxLength={60}
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <div className="duration-selector">
            {[5, 15, 25].map(min => (
              <button
                key={min}
                className={`duration-btn ${duration === min ? 'active' : ''}`}
                onClick={() => setDuration(min)}
              >
                {min} 分钟
              </button>
            ))}
          </div>
          <button className="start-btn" onClick={startFocus}>
            开始专心
          </button>
        </div>
      </div>
    )
  }

  if (stage === 'focusing') {
    return (
      <div className="focus-container focusing">
        <Helmet>
          <title>Focusing... | Tiny Steps</title>
        </Helmet>
        <div className="page-hero page-hero--compact">
          <img
            src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80"
            alt=""
            className="page-hero-img"
          />
          <div className="page-hero-overlay"></div>
          <div className="page-hero-content">
            <div className="focus-task">{task}</div>
            <div className="timer">{formatTime(timeLeft)}</div>
            <div className="timer-controls">
              <button onClick={() => setIsPaused(!isPaused)}>
                {isPaused ? '继续' : '暂停'}
              </button>
              <button onClick={() => setStage('complete')}>提前结束</button>
            </div>
          </div>
        </div>

        <div className="focus-body">
          <div className="body-double">
            <div className="breathing-circle"></div>
            <p>有人在这里陪你一起安静坐着。</p>
          </div>

          <div className="distraction-section">
            <h3>有分心的念头吗？写下来放在这里就好。</h3>
            <div className="distraction-input-group">
              <input
                type="text"
                value={currentDistraction}
                onChange={(e) => setCurrentDistraction(e.target.value)}
                placeholder="写下分心的想法..."
                onKeyPress={(e) => e.key === 'Enter' && addDistraction()}
              />
              <button onClick={addDistraction}>记一下</button>
            </div>
            {distractions.length > 0 && (
              <ul className="distraction-list">
                {distractions.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="focus-container complete">
      <Helmet>
        <title>Focus Session Complete! | Tiny Steps</title>
      </Helmet>
      <div className="page-hero">
        <img
          src="https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=1600&q=80"
          alt=""
          className="page-hero-img"
        />
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1>这段专心时间结束了</h1>
          <p className="complete-sub">你已经完成了一次小小的投入。</p>
        </div>
      </div>
      <div className="focus-body">
        <div className="complete-actions">
          <button onClick={() => {
            setStage('setup')
            setTask('')
            setDistractions([])
          }}>
            再来一段专心
          </button>
          <button onClick={() => navigate('/calm')}>去缓一缓</button>
        </div>
      </div>
    </div>
  )
}

export default Focus
