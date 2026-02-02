"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './RecentlyViewed.module.css';

export default function RecentlyViewed({ currentPost }) {
    const [recentPosts, setRecentPosts] = useState([]);

    useEffect(() => {
        // Load existing history
        const history = JSON.parse(localStorage.getItem('readHistory') || '[]');

        // If currentPost is provided, add it to history
        if (currentPost) {
            const newHistory = [
                currentPost,
                ...history.filter(p => p.id !== currentPost.id)
            ].slice(0, 5); // Keep only last 5 items

            localStorage.setItem('readHistory', JSON.stringify(newHistory));
            setRecentPosts(newHistory.filter(p => p.id !== currentPost.id));
        } else {
            setRecentPosts(history);
        }
    }, [currentPost]);

    if (recentPosts.length === 0) return null;

    return (
        <div className={styles.container}>
            <h3 className={styles.heading}>Tin đã xem</h3>
            <div className={styles.list}>
                {recentPosts.map(post => (
                    <Link key={post.id} href={`/post/${post.id}`} className={styles.item}>
                        <div className={styles.imageWrapper}>
                            <img src={post.image} alt={post.title} />
                        </div>
                        <span className={styles.title}>{post.title}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
