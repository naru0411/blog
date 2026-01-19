import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { PostDetail } from './pages/PostDetail';
import './index.css';

function App() {
  return (
    <Router>
      <div className="gradient-bg"></div>
      <div className="blob" style={{ top: '-100px', right: '-100px' }}></div>
      <div className="blob" style={{ bottom: '-100px', left: '-100px', animationDelay: '-5s' }}></div>

      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<PostDetail />} />
      </Routes>

      <footer style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        © 2026 TechBlog. Built with React & Passion.
      </footer>
    </Router>
  );
}

export default App;
