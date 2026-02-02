"use client";

import styles from './Background.module.css';

export default function Background() {
    return (
        <div className={styles.background}>
            <div className={styles.blob}></div>
            <div className={styles.blob}></div>
            <div className={styles.blob}></div>
            <div className={styles.grid}></div>
        </div>
    );
}
