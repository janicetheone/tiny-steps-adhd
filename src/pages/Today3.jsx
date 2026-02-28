import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import './Today3.css'

function Today3() {
  const [must, setMust] = useState([])
  const [nice, setNice] = useState([])
  const [later, setLater] = useState([])
  const [mustInput, setMustInput] = useState('')
  const [niceInput, setNiceInput] = useState('')
  const [laterInput, setLaterInput] = useState('')

  useEffect(() => {
    const today = new Date().toDateString()
    const stored = localStorage.getItem('today3-data')
    if (stored) {
      const data = JSON.parse(stored)
      if (data.date === today) {
        setMust(data.must || [])
        setNice(data.nice || [])
        setLater(data.later || [])
      } else {
        setLater(data.later || [])
      }
    }
  }, [])

  useEffect(() => {
    const today = new Date().toDateString()
    localStorage.setItem('today3-data', JSON.stringify({
      date: today,
      must,
      nice,
      later
    }))
  }, [must, nice, later])

  const addTask = (list, setList, input, setInput, max) => {
    if (!input.trim()) return
    if (max && list.length >= max) return
    setList([...list, { text: input, done: false }])
    setInput('')
  }

  const toggleTask = (list, setList, index) => {
    const newList = [...list]
    newList[index].done = !newList[index].done
    setList(newList)
  }

  const deleteTask = (list, setList, index) => {
    setList(list.filter((_, i) => i !== index))
  }

  return (
    <div className="today3-container">
      <Helmet>
        <title>ADHD Daily Planner Free: Pick 3 Tasks, No Overwhelm | Tiny Steps</title>
        <meta name="description" content="A simple daily planner for ADHD — just pick your top 3 tasks. Categorize by priority, check them off, no overwhelm. Free, no sign-up." />
        <meta property="og:title" content="ADHD Daily Planner Free: Pick 3 Tasks | Tiny Steps" />
        <meta property="og:description" content="A simple daily planner for ADHD — just pick your top 3 tasks. No overwhelm." />
        <meta property="og:url" content="https://tinysteps.app/today3" />
        <link rel="canonical" href="https://tinysteps.app/today3" />
      </Helmet>
      <div className="page-hero">
        <img
          src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1600&q=80"
          alt=""
          className="page-hero-img"
        />
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1 className="today3-title">今天可以先挑最多三件最重要的事。</h1>
        </div>
      </div>

      <div className="today3-body">
        <section className="task-section must">
          <h2>必须做 <span className="count">{must.length}/3</span></h2>
          <div className="task-input-group">
            <input
              type="text"
              value={mustInput}
              onChange={(e) => setMustInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask(must, setMust, mustInput, setMustInput, 3)}
              placeholder="添加一件必须做的事..."
              disabled={must.length >= 3}
            />
            <button
              onClick={() => addTask(must, setMust, mustInput, setMustInput, 3)}
              disabled={must.length >= 3}
            >
              添加
            </button>
          </div>
          {must.length >= 3 && (
            <p className="limit-hint">已经 3 件了，完成一件再加。</p>
          )}
          <ul className="task-list">
            {must.map((task, i) => (
              <li key={i} className={task.done ? 'done' : ''}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(must, setMust, i)}
                />
                <span>{task.text}</span>
                <button className="delete-btn" onClick={() => deleteTask(must, setMust, i)}>×</button>
              </li>
            ))}
          </ul>
        </section>

        <section className="task-section nice">
          <h2>有精力再做 <span className="count">{nice.length}/5</span></h2>
          <div className="task-input-group">
            <input
              type="text"
              value={niceInput}
              onChange={(e) => setNiceInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask(nice, setNice, niceInput, setNiceInput, 5)}
              placeholder="有精力的话可以做..."
              disabled={nice.length >= 5}
            />
            <button
              onClick={() => addTask(nice, setNice, niceInput, setNiceInput, 5)}
              disabled={nice.length >= 5}
            >
              添加
            </button>
          </div>
          <ul className="task-list">
            {nice.map((task, i) => (
              <li key={i} className={task.done ? 'done' : ''}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(nice, setNice, i)}
                />
                <span>{task.text}</span>
                <button className="delete-btn" onClick={() => deleteTask(nice, setNice, i)}>×</button>
              </li>
            ))}
          </ul>
        </section>

        <section className="task-section later">
          <h2>改天再说</h2>
          <div className="task-input-group">
            <input
              type="text"
              value={laterInput}
              onChange={(e) => setLaterInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask(later, setLater, laterInput, setLaterInput)}
              placeholder="暂时不急的事..."
            />
            <button onClick={() => addTask(later, setLater, laterInput, setLaterInput)}>
              添加
            </button>
          </div>
          <ul className="task-list">
            {later.slice(0, 10).map((task, i) => (
              <li key={i}>
                <span>{task.text}</span>
                <button className="delete-btn" onClick={() => deleteTask(later, setLater, i)}>×</button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

export default Today3
