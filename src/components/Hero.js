import Link from 'next/link';
import styles from './Hero.module.css';
import { posts } from '@/data/posts';

export default function Hero() {
    const heroPost = posts[0]; // Use the first post as the hero

    return (
        <div className={styles.hero}>
            <img
                src={heroPost.image}
                alt={heroPost.title}
                className={styles.image}
            />
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                <span className={styles.tag}>{heroPost.category}</span>
                <h2 className={styles.title}>
                    <Link href={`/post/${heroPost.id}`}>
                        {heroPost.title}
                    </Link>
                </h2>
                <p className={styles.description}>
                    {heroPost.excerpt}
                </p>
            </div>
        </div>
    );
}
