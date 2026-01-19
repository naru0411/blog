import { useParams, Link } from 'react-router-dom';
import { posts } from '../data';

export const PostDetail = () => {
    const { id } = useParams();
    const post = posts.find(p => p.id === id);

    if (!post) return <div className="container">Post not found</div>;

    return (
        <main className="container" style={{ padding: '4rem 20px', maxWidth: '800px' }}>
            <Link to="/" style={{ color: 'var(--primary)', marginBottom: '2rem', display: 'inline-block' }}>
                ← Back to Home
            </Link>

            <img src={post.imageUrl} alt={post.title} style={{
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                borderRadius: '24px',
                marginBottom: '3rem',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }} />

            <header style={{ marginBottom: '3rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{post.date}</span>
                <h1 style={{ margin: '1rem 0', fontSize: '3.5rem', lineHeight: '1.1' }}>{post.title}</h1>
                <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span>Written by {post.author}</span>
                </div>
            </header>

            <article style={{
                fontSize: '1.2rem',
                lineHeight: '1.8',
                color: '#e2e8f0',
                whiteSpace: 'pre-line'
            }}>
                {post.content}
            </article>

            <footer style={{ marginTop: '5rem', padding: '3rem 0', borderTop: '1px solid var(--card-border)' }}>
                <div className="glass" style={{ padding: '2rem', textAlign: 'center' }}>
                    <h3 style={{ marginBottom: '1rem' }}>この記事をシェアする</h3>
                    <p style={{ color: 'var(--text-muted)' }}>SNSでの共有はこちら（デモ）</p>
                </div>
            </footer>
        </main>
    );
};
