import { posts } from '../data';
import { PostCard } from '../components/PostCard';

export const Home = () => {
    return (
        <main className="container" style={{ padding: '4rem 20px' }}>
            <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 style={{ marginBottom: '1rem' }}>Latest Insights</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
                    テクノロジー、デザイン、そして未来についての考察を共有します。
                </p>
            </section>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '2.5rem',
                padding: '2rem 0'
            }}>
                {posts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </main>
    );
};
