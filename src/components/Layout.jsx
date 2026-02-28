import { Link, useLocation } from 'react-router-dom'
import './Layout.css'

function Layout({ children }) {
  const location = useLocation()
  
  return (
    <div className="layout">
      <nav className="nav">
        <Link to="/" className="nav-logo">ADHD SuperRoom</Link>
        <div className="nav-links">
          <Link to="/calm" className={location.pathname === '/calm' ? 'active' : ''}>
            放松
          </Link>
          <Link to="/superroom" className={location.pathname === '/superroom' ? 'active' : ''}>
            超能力
          </Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>
            关于
          </Link>
        </div>
      </nav>
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>本站不提供医疗或心理诊断建议。如需专业帮助，请咨询专业机构。</p>
      </footer>
    </div>
  )
}

export default Layout
