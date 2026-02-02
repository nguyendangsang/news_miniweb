import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.column}>
                    <h3>NewsWeb</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        Trang tin tức công nghệ và đời sống hàng đầu. Cập nhật liên tục 24/7.
                    </p>
                </div>
                <div className={styles.column}>
                    <h3>Danh mục</h3>
                    <ul>
                        <li><Link href="/technology">Công nghệ</Link></li>
                        <li><Link href="/business">Kinh doanh</Link></li>
                        <li><Link href="/lifestyle">Đời sống</Link></li>
                    </ul>
                </div>
                <div className={styles.column}>
                    <h3>Liên hệ</h3>
                    <ul className={styles.contactList}>
                        <li>
                            <span className={styles.icon}>📍</span>
                            <span>Tòa nhà TechHub, Quận 1, TP. HCM</span>
                        </li>
                        <li>
                            <span className={styles.icon}>📧</span>
                            <a href="mailto:contact@newsweb.com">contact@newsweb.com</a>
                        </li>
                        <li>
                            <span className={styles.icon}>📞</span>
                            <a href="tel:0909123456">0909 123 456</a>
                        </li>
                    </ul>
                </div>
                <div className={styles.column}>
                    <h3>Đăng ký nhận tin</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        Nhận những tin tức công nghệ mới nhất vào email của bạn.
                    </p>
                    <form className={styles.newsletterForm}>
                        <input type="email" placeholder="Email của bạn" className={styles.newsletterInput} />
                        <button type="submit" className={styles.newsletterBtn}>Gửi</button>
                    </form>
                </div>
            </div>
            <div className={styles.copyright}>
                &copy; {new Date().getFullYear()} NewsWeb. All rights reserved.
            </div>
        </footer>
    );
}
