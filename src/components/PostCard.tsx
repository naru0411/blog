import { Link } from 'react-router-dom';
import type { Post } from '../data';

export const PostCard = ({ post }: { post: Post }) => (
    <Link to={`/post/${post.id}`} className="glass glow-on-hover" style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        height: '100%',
        textDecoration: 'none'
    }}>
        <div style={{ height: '200px', width: '100%', overflow: 'hidden' }}>
            <img src={post.imageUrl} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'var(--transition)' }} />
        </div>
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{post.date}</span>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#fff' }}>{post.title}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1 }}>{post.excerpt}</p>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>By {post.author}</span>
                <span style={{ color: 'var(--primary)' }}>Read More →</span>
            </div>
        </div>
    </Link>
);
