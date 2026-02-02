import NewsGrid from '@/components/NewsGrid';
import { notFound } from 'next/navigation';
import { getRSSFeed } from '@/utils/rss';

const categoryMap = {
    'technology': 'Công nghệ',
    'business': 'Kinh doanh',
    'lifestyle': 'Đời sống'
};

export async function generateMetadata({ params }) {
    const { category } = await params;
    const catName = categoryMap[category];

    if (!catName) {
        return {
            title: 'Không tìm thấy trang',
        };
    }

    return {
        title: `${catName} - docbao.com`,
    };
}

export const revalidate = 3600;

export default async function CategoryPage({ params }) {
    const { category } = await params;
    const catName = categoryMap[category];

    if (!catName) {
        notFound();
    }

    // Get RSS posts
    const categoryPosts = await getRSSFeed(catName);

    return (
        <div className="container" style={{ paddingTop: '2rem', minHeight: '80vh' }}>
            <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                <span style={{ color: 'var(--accent)', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.9rem' }}>
                    Chuyên mục
                </span>
                <h1 className="section-title" style={{ marginTop: '0.5rem', marginBottom: 0, border: 'none', padding: 0 }}>
                    {catName}
                </h1>
            </div>

            {categoryPosts.length > 0 ? (
                <NewsGrid posts={categoryPosts} />
            ) : (
                <p>Chưa có bài viết nào trong chuyên mục này.</p>
            )}
        </div>
    );
}
