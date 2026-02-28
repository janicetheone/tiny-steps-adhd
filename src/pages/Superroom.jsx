import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import './Superroom.css'
import { superpowers } from '../data/superpowers'

function Superroom() {
  const [dailyPicks, setDailyPicks] = useState([])
  const [activated, setActivated] = useState([])
  const [filter, setFilter] = useState('all')
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const today = new Date().toDateString()
    const stored = localStorage.getItem('superroom-data')

    if (stored) {
      const data = JSON.parse(stored)
      if (data.date === today) {
        setDailyPicks(data.dailyPicks || [])
        setActivated(data.activated || [])
      } else {
        generateDailyPicks()
      }
      setFavorites(data.favorites || [])
    } else {
      generateDailyPicks()
    }
  }, [])

  useEffect(() => {
    const today = new Date().toDateString()
    localStorage.setItem('superroom-data', JSON.stringify({
      date: today,
      dailyPicks,
      activated,
      favorites
    }))
  }, [dailyPicks, activated, favorites])

  const generateDailyPicks = () => {
    const shuffled = [...superpowers].sort(() => 0.5 - Math.random())
    setDailyPicks(shuffled.slice(0, 3))
    setActivated([])
  }

  const activatePower = (id) => {
    if (!activated.includes(id)) {
      setActivated([...activated, id])
    }
  }

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(f => f !== id))
    } else {
      setFavorites([...favorites, id])
    }
  }

  const filteredPowers = filter === 'all'
    ? superpowers
    : superpowers.filter(p => p.tags.includes(filter))

  return (
    <div className="superroom-container">
      <Helmet>
        <title>ADHD Superpowers: Discover Your Unique Strengths | Tiny Steps</title>
        <meta name="description" content="ADHD isn't just challenges — discover the superpowers it gives you. Hyperfocus, creativity, energy, pattern recognition and more." />
        <meta property="og:title" content="ADHD Superpowers: Discover Your Strengths | Tiny Steps" />
        <meta property="og:description" content="ADHD isn't just challenges — discover the superpowers it gives you." />
        <meta property="og:url" content="https://tinysteps.app/superroom" />
        <link rel="canonical" href="https://tinysteps.app/superroom" />
      </Helmet>
      <div className="page-hero">
        <img
          src="https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=1600&q=80"
          alt=""
          className="page-hero-img"
        />
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1 className="superroom-title">看看 ADHD 带来的那些好用的特质</h1>
        </div>
      </div>

      <div className="superroom-body">
        {dailyPicks.length > 0 && (
          <section className="daily-picks">
            <h2>今日超能力 <span className="activated-count">已点亮 {activated.length}/3</span></h2>
            <div className="picks-grid">
              {dailyPicks.map(power => (
                <div key={power.id} className={`power-card ${activated.includes(power.id) ? 'activated' : ''}`}>
                  <h3>{power.title}</h3>
                  <p className="description">{power.description}</p>
                  <p className="example">{power.example}</p>
                  <button
                    onClick={() => activatePower(power.id)}
                    disabled={activated.includes(power.id)}
                  >
                    {activated.includes(power.id) ? '已点亮' : '这就是我'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="all-powers">
          <div className="section-photo-strip">
            <img src="https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1200&q=80" alt="" />
          </div>
          <h2>超能力卡片墙</h2>
          <div className="filter-buttons">
            {['all', '工作', '人际', '生活', '学习'].map(tag => (
              <button
                key={tag}
                className={filter === tag ? 'active' : ''}
                onClick={() => setFilter(tag)}
              >
                {tag === 'all' ? '全部' : tag}
              </button>
            ))}
          </div>
          <div className="powers-grid">
            {filteredPowers.map(power => (
              <div key={power.id} className="power-card-small">
                <button
                  className={`favorite-btn ${favorites.includes(power.id) ? 'favorited' : ''}`}
                  onClick={() => toggleFavorite(power.id)}
                >
                  {favorites.includes(power.id) ? '★' : '☆'}
                </button>
                <div className="tags">
                  {power.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <h3>{power.title}</h3>
                <p>{power.description}</p>
                {power.misunderstood && (
                  <p className="misunderstood">{power.misunderstood}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Superroom
