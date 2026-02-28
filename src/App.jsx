import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Focus from './pages/Focus'
import Calm from './pages/Calm'
import Today3 from './pages/Today3'
import Superroom from './pages/Superroom'
import About from './pages/About'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/focus" element={<Focus />} />
          <Route path="/calm" element={<Calm />} />
          <Route path="/today3" element={<Today3 />} />
          <Route path="/superroom" element={<Superroom />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
