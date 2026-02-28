import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import './Home.css'

function Home() {
  const navigate = useNavigate()
  const [showHealing, setShowHealing] = useState(false)
  const [healingImage, setHealingImage] = useState('')

  const cuteAnimals = [
    'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=600&q=80',
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=80',
    'https://images.unsplash.com/photo-1548681528-6a5c45b66b42?w=600&q=80',
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&q=80',
    'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=80',
    'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=600&q=80'
  ]

  const showHealingMoment = () => {
    const randomImage = cuteAnimals[Math.floor(Math.random() * cuteAnimals.length)]
    setHealingImage(randomImage)
    setShowHealing(true)
  }

  const cards = [
    {
      title: 'Focus Mode',
      subtitle: '给自己一小段不被打扰的时间',
      tag1: 'Timer',
      tag2: 'Deep Work',
      image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80',
      accent: '#C084FC',
      path: '/focus'
    },
    {
      title: 'Take a Break',
      subtitle: '呼吸一下、发个呆也可以',
      tag1: 'Breathe',
      tag2: 'Stretch',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80',
      accent: '#6EE7B7',
      path: '/calm'
    },
    {
      title: 'Daily Tasks',
      subtitle: '今天先挑几件事就够了',
      tag1: 'Planner',
      tag2: 'Top 3',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=80',
      accent: '#7DD3FC',
      path: '/today3'
    },
    {
      title: 'Superpowers',
      subtitle: 'ADHD 带来的那些好用特质',
      tag1: 'Strengths',
      tag2: 'ADHD+',
      image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=600&q=80',
      accent: '#F9A8D4',
      path: '/superroom'
    }
  ]

  return (
    <div className="home">
      <Helmet>
        <title>Free ADHD Tools: Focus Timer, Task Planner & More | Tiny Steps</title>
        <meta name="description" content="Free online tools designed for ADHD brains — focus timer, breathing exercises, daily planner, and superpower discovery. No sign-up required." />
        <meta property="og:title" content="Free ADHD Tools: Focus Timer, Task Planner & More | Tiny Steps" />
        <meta property="og:description" content="Free online tools designed for ADHD brains — focus timer, breathing exercises, daily planner, and superpower discovery." />
        <meta property="og:url" content="https://tinysteps.app/" />
        <meta name="twitter:title" content="Free ADHD Tools | Tiny Steps" />
        <meta name="twitter:description" content="Focus timer, breathing exercises, daily planner — built for ADHD brains." />
        <link rel="canonical" href="https://tinysteps.app/" />
      </Helmet>
      <section className="hero">
        {/* 3D decorative elements */}
        <div className="hero-sphere"></div>
        <div className="hero-sphere-small"></div>
        <div className="hero-scribble"></div>
        <div className="hero-scribble-2"></div>
        <div className="hero-badge">ADHD</div>

        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-title-line">我们是</span>
            <span className="hero-title-big">无敌战士!</span>
          </h1>
          <p className="hero-subtitle">只是还未入伍</p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={showHealingMoment}>
              治愈一刻
            </button>
            <button className="btn-secondary" onClick={() => navigate('/focus')}>
              开始专注
            </button>
          </div>
        </div>
      </section>

      {showHealing && (
        <div className="healing-modal" onClick={() => setShowHealing(false)}>
          <div className="healing-content" onClick={(e) => e.stopPropagation()}>
            <button className="healing-close" onClick={() => setShowHealing(false)}>×</button>
            <img src={healingImage} alt="治愈时刻" className="healing-image" />
            <p className="healing-text">深呼吸，你做得很好</p>
            <button className="healing-another" onClick={showHealingMoment}>
              换一张
            </button>
          </div>
        </div>
      )}

      <section className="cards-section">
        <div className="cards-header">
          <p className="cards-eyebrow">EXPLORE TOOLS</p>
          <h2 className="cards-heading">Built for ADHD Brains</h2>
        </div>
        <div className="cards">
          {cards.map((card, index) => (
            <div
              key={index}
              className="card"
              style={{ '--card-accent': card.accent }}
              onClick={() => navigate(card.path)}
            >
              <div className="card-info" style={{ backgroundColor: card.accent }}>
                <div className="card-tags">
                  <span className="card-tag">{card.tag1}</span>
                  <span className="card-tag">{card.tag2}</span>
                </div>
                <h3 className="card-title">{card.title}</h3>
                <p className="card-subtitle">{card.subtitle}</p>
              </div>
              <div className="card-image">
                <img src={card.image} alt={card.title} />
                <div className="card-readmore">
                  <span>Go</span>
                  <span className="card-arrow">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
