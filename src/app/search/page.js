import NewsGrid from '@/components/NewsGrid';
import { getRSSFeed } from '@/utils/rss';

export const metadata = {
    title: 'Tìm kiếm - NewsWeb',
};

export const revalidate = 3600;

export default async function SearchPage({ searchParams }) {
    const { q } = await searchParams;
    const query = q ? q.toLowerCase() : '';

    // Get RSS posts
    const rssPosts = await getRSSFeed();

    // Use only RSS posts
    const allPosts = rssPosts;

    const results = allPosts.filter(post =>
        post.title.toLowerCase().includes(query) ||
        (post.content && post.content.toLowerCase().includes(query)) ||
        (post.excerpt && post.excerpt.toLowerCase().includes(query))
    );

    return (
        <div className="container" style={{ paddingTop: '2rem', minHeight: '60vh' }}>
            <h1 className="section-title" style={{ marginBottom: '2rem' }}>
                Kết quả tìm kiếm: "{q}"
            </h1>

            {results.length > 0 ? (
                <NewsGrid posts={results} />
            ) : (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '3rem' }}>
                    <p style={{ fontSize: '1.2rem' }}>Không tìm thấy bài viết nào phù hợp với từ khóa này.</p>
                    <p style={{ marginTop: '0.5rem' }}>Vui lòng thử lại với từ khóa khác.</p>
                </div>
            )}
        </div>
    );
}
