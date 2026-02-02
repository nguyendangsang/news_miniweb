import Link from 'next/link';
import styles from './Header.module.css';
import Search from './Search';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          News<span>Web</span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>Trang chủ</Link>
          <Link href="/technology" className={styles.navLink}>Công nghệ</Link>
          <Link href="/business" className={styles.navLink}>Kinh doanh</Link>
          <Link href="/lifestyle" className={styles.navLink}>Đời sống</Link>
          <Link href="/contact" className={styles.navLink}>Liên hệ</Link>
        </nav>

        <div className={styles.actions}>
          <Search />
          <ThemeToggle />
          <button className="btn btn-primary">Đăng nhập</button>
        </div>
      </div>
    </header>
  );
}
