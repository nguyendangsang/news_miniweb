import Link from 'next/link';
import styles from './RelatedPosts.module.css';
import { posts } from '@/data/posts';

export default function RelatedPosts({ currentPostId, category }) {
    // Filter posts: same category, not the current post, limit to 3
    const relatedPosts = posts
        .filter((post) => post.category === category && post.id !== currentPostId)
        .slice(0, 3);

    if (relatedPosts.length === 0) {
        return null;
    }

    return (
        <div className={styles.container}>
            <h3 className={styles.heading}>Bài viết liên quan</h3>
            <div className={styles.grid}>
                {relatedPosts.map((post) => (
                    <Link key={post.id} href={`/post/${post.id}`} className={styles.card}>
                        <div className={styles.imageContainer}>
                            <img src={post.image} alt={post.title} className={styles.image} />
                        </div>
                        <div>
                            <h4 className={styles.title}>{post.title}</h4>
                            <span className={styles.date}>{post.date}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
