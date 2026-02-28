import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import './Calm.css'

function Calm() {
  const [mode, setMode] = useState(null)
  const [breathingPhase, setBreathingPhase] = useState('inhale')
  const [breathCount, setBreathCount] = useState(0)
  const [checklist, setChecklist] = useState({
    stretch: false,
    water: false,
    shoulder: false
  })
  const [randomAction, setRandomAction] = useState('')

  const actions = [
    '站起来走到窗边看 10 秒钟',
    '把桌面上一个物品放回该去的地方',
    '闭上眼睛深呼吸三次',
    '伸展双臂，够向天花板',
    '喝一口水，慢慢咽下去',
    '整理一下桌面的一个小角落',
    '看看窗外的天空或树',
    '转动脚踝，左右各三圈'
  ]

  useEffect(() => {
    if (mode === 'breathing' && breathCount < 4) {
      const phases = ['inhale', 'hold', 'exhale', 'pause']
      const durations = [4000, 4000, 4000, 4000]
      let currentPhaseIndex = phases.indexOf(breathingPhase)

      const timer = setTimeout(() => {
        currentPhaseIndex = (currentPhaseIndex + 1) % phases.length
        setBreathingPhase(phases[currentPhaseIndex])
        if (phases[currentPhaseIndex] === 'inhale') {
          setBreathCount(prev => prev + 1)
        }
      }, durations[currentPhaseIndex])

      return () => clearTimeout(timer)
    }
  }, [mode, breathingPhase, breathCount])

  const getRandomAction = () => {
    const random = actions[Math.floor(Math.random() * actions.length)]
    setRandomAction(random)
  }

  const phaseText = {
    inhale: '吸气',
    hold: '屏息',
    exhale: '呼气',
    pause: '停'
  }

  return (
    <div className="calm-container">
      <Helmet>
        <title>ADHD Breathing & Stretching Exercises Free: Calm Your Mind | Tiny Steps</title>
        <meta name="description" content="Simple breathing exercises and gentle stretches designed for ADHD brains. Take a break, reset your nervous system, no experience needed." />
        <meta property="og:title" content="ADHD Breathing & Stretching Exercises | Tiny Steps" />
        <meta property="og:description" content="Simple breathing exercises and gentle stretches for ADHD brains. Calm your mind in minutes." />
        <meta property="og:url" content="https://tinysteps.app/calm" />
        <link rel="canonical" href="https://tinysteps.app/calm" />
      </Helmet>
      <div className="page-hero">
        <img
          src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=1600&q=80"
          alt=""
          className="page-hero-img"
        />
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1 className="calm-title">选择一个适合现在的方式</h1>
        </div>
      </div>

      <div className="calm-body">
        <div className="mode-buttons">
          <button
            className={mode === 'breathing' ? 'active' : ''}
            onClick={() => {
              setMode('breathing')
              setBreathCount(0)
              setBreathingPhase('inhale')
            }}
          >
            我有点紧张
          </button>
          <button
            className={mode === 'stretch' ? 'active' : ''}
            onClick={() => setMode('stretch')}
          >
            我有点疲惫
          </button>
          <button
            className={mode === 'random' ? 'active' : ''}
            onClick={() => setMode('random')}
          >
            我在发呆
          </button>
        </div>

        {mode === 'breathing' && (
          <div className="breathing-mode">
            <h2>跟着节奏做 4 次呼吸就好。</h2>
            <div className={'breathing-visual ' + breathingPhase}>
              <div className="breath-circle"></div>
            </div>
            <p className="breath-text">{phaseText[breathingPhase]}</p>
            <p className="breath-count">{breathCount} / 4</p>
            {breathCount >= 4 && (
              <p className="breath-complete">完成了！感觉好一点了吗？</p>
            )}
          </div>
        )}

        {mode === 'stretch' && (
          <div className="stretch-mode">
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80"
              alt=""
              className="mode-photo"
            />
            <h2>做几个简单的动作</h2>
            <div className="checklist">
              <label className={checklist.stretch ? 'checked' : ''}>
                <input
                  type="checkbox"
                  checked={checklist.stretch}
                  onChange={(e) => setChecklist({...checklist, stretch: e.target.checked})}
                />
                <span>站起来伸展 30 秒</span>
              </label>
              <label className={checklist.water ? 'checked' : ''}>
                <input
                  type="checkbox"
                  checked={checklist.water}
                  onChange={(e) => setChecklist({...checklist, water: e.target.checked})}
                />
                <span>喝几口水</span>
              </label>
              <label className={checklist.shoulder ? 'checked' : ''}>
                <input
                  type="checkbox"
                  checked={checklist.shoulder}
                  onChange={(e) => setChecklist({...checklist, shoulder: e.target.checked})}
                />
                <span>转动肩膀 / 颈部若干次</span>
              </label>
            </div>
          </div>
        )}

        {mode === 'random' && (
          <div className="random-mode">
            <button className="random-btn" onClick={getRandomAction}>
              帮我随机一个小动作
            </button>
            {randomAction && (
              <div className="random-action">
                <p>{randomAction}</p>
                <button className="change-btn" onClick={getRandomAction}>
                  换一个
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Calm
