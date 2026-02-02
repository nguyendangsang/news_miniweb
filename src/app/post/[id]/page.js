import { posts } from '@/data/posts';

import styles from './page.module.css';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RelatedPosts from '@/components/RelatedPosts';
import { getRSSFeed } from '@/utils/rss';
import TextToSpeech from '@/components/TextToSpeech';
import ScrollProgress from '@/components/ScrollProgress';
import ShareButtons from '@/components/ShareButtons';
import RecentlyViewed from '@/components/RecentlyViewed';
import Comments from '@/components/Comments';

export async function generateMetadata({ params }) {
    const { id } = await params;
    let post;

    if (id.startsWith('rss-')) {
        const rssPosts = await getRSSFeed();
        post = rssPosts.find(p => p.id === id);
    } else {
        post = posts.find((p) => p.id === parseInt(id));
    }

    if (!post) {
        return {
            title: 'Bài viết không tồn tại',
        };
    }

    return {
        title: `${post.title} - NewsWeb`,
        description: post.excerpt,
    };
}

export default async function PostPage({ params }) {
    const { id } = await params;
    let post;

    if (id.startsWith('rss-')) {
        const rssPosts = await getRSSFeed();
        post = rssPosts.find(p => p.id === id);
    } else {
        post = posts.find((p) => p.id === parseInt(id));
    }

    if (!post) {
        notFound();
    }

    const isRss = id.startsWith('rss-');

    // Prepare minimal post data for history (avoid saving full content)
    const postForHistory = {
        id: post.id,
        title: post.title,
        image: post.image
    };

    return (
        <>
            <ScrollProgress />
            <div className={styles.wrapper}>
                <article className={styles.container}>
                    <header className={styles.header}>
                        <div className={styles.meta}>
                            <span className={styles.category}>{post.category}</span>
                            <span className={styles.dot}></span>
                            <span>{post.date}</span>
                            <span className={styles.dot}></span>
                            <span>{post.author}</span>
                        </div>
                        <h1 className={styles.title}>{post.title}</h1>
                        <TextToSpeech content={post.content} />
                    </header>

                    <div className={styles.imageContainer}>
                        <img src={post.image} alt={post.title} className={styles.image} />
                    </div>

                    <div
                        className={styles.content}
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    {isRss && (
                        <div style={{ marginTop: '1rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
                            <p>Nguồn: VnExpress. <a href={post.originalLink} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Xem bài gốc</a></p>
                        </div>
                    )}

                    <ShareButtons title={post.title} url={`https://news-web-demo.vercel.app/post/${post.id}`} />

                    <Comments />

                    <RelatedPosts currentPostId={post.id} category={post.category} />

                    <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                        <Link href="/" className={styles.backLink}>
                            ← Quay lại trang chủ
                        </Link>
                    </div>
                </article>

                <aside className={styles.sidebar}>
                    <RecentlyViewed currentPost={postForHistory} />
                </aside>
            </div>
        </>
    );
}
