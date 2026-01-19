import { Link } from 'react-router-dom';

export const Header = () => (
    <header className="glass" style={{
        position: 'sticky',
        top: '20px',
        margin: '20px auto',
        maxWidth: '1060px',
        width: '95%',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100
    }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #fff, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            TechBlog
        </Link>
        <nav style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <Link to="/" style={{ transition: 'var(--transition)' }} className="nav-link">Home</Link>
            <a href="#" style={{ transition: 'var(--transition)' }} className="nav-link">Articles</a>
            <a href="#" style={{ transition: 'var(--transition)' }} className="nav-link">Contact</a>
        </nav>
    </header>
);
