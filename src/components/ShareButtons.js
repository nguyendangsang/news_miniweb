"use client";

import { useEffect, useState } from 'react';
import styles from './ShareButtons.module.css';

export default function ShareButtons({ title, url }) {
    const [currentUrl, setCurrentUrl] = useState('');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setCurrentUrl(url || window.location.href);
        }
    }, [url]);

    const handleShare = (platform) => {
        let shareUrl = '';
        const text = encodeURIComponent(title);
        const link = encodeURIComponent(currentUrl);

        switch (platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${link}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${link}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${link}`;
                break;
            case 'copy':
                navigator.clipboard.writeText(currentUrl);
                alert('Đã sao chép liên kết!');
                return;
        }

        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    };

    return (
        <div className={styles.container}>
            <span className={styles.label}>Chia sẻ:</span>
            <button onClick={() => handleShare('facebook')} className={`${styles.btn} ${styles.facebook}`} title="Facebook">
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
            </button>
            <button onClick={() => handleShare('twitter')} className={`${styles.btn} ${styles.twitter}`} title="Twitter/X">
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
            </button>
            <button onClick={() => handleShare('linkedin')} className={`${styles.btn} ${styles.linkedin}`} title="LinkedIn">
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
            </button>
            <button onClick={() => handleShare('copy')} className={`${styles.btn} ${styles.copy}`} title="Sao chép link">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            </button>
        </div>
    );
}
