import Link from 'next/link';
import styles from './NewsGrid.module.css';
import { posts } from '@/data/posts';

export default function NewsGrid({ posts: customPosts }) {
    // If customPosts is provided, use it. Otherwise, use default logic (all posts except id: 1)
    const displayPosts = customPosts || posts.filter(post => post.id !== 1);

    return (
        <div className={styles.grid}>
            {displayPosts.map((news) => (
                <article key={news.id} className={styles.card}>
                    {news.originalLink ? (
                        <a href={news.originalLink} target="_blank" rel="noopener noreferrer" className={styles.link}>
                            <div className={styles.imageContainer}>
                                <img src={news.image} alt={news.title} className={styles.image} />
                            </div>
                            <div className={styles.content}>
                                <span className={styles.category}>{news.category}</span>
                                <h3 className={styles.title}>{news.title}</h3>
                                <p className={styles.excerpt}>{news.excerpt}</p>
                                <span style={{ fontSize: '0.8rem', color: 'var(--accent)', marginTop: '0.5rem', display: 'inline-block' }}>
                                    Đọc trên VnExpress →
                                </span>
                            </div>
                        </a>
                    ) : (
                        <Link href={`/post/${news.id}`} className={styles.link}>
                            <div className={styles.imageContainer}>
                                <img src={news.image} alt={news.title} className={styles.image} />
                            </div>
                            <div className={styles.content}>
                                <span className={styles.category}>{news.category}</span>
                                <h3 className={styles.title}>{news.title}</h3>
                                <p className={styles.excerpt}>{news.excerpt}</p>
                            </div>
                        </Link>
                    )}
                </article>
            ))}
        </div>
    );
}
