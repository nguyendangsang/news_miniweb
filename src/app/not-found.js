import Link from 'next/link';

export default function NotFound() {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '60vh',
            textAlign: 'center',
            padding: '2rem'
        }}>
            <h1 style={{ fontSize: '6rem', fontWeight: '800', color: 'var(--primary)', lineHeight: 1, marginBottom: '1rem' }}>404</h1>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Không tìm thấy trang</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '500px' }}>
                Trang bạn đang tìm kiếm có thể đã bị xóa, chuyển đi hoặc không tồn tại.
            </p>
            <Link href="/" className="btn btn-primary">
                Quay về trang chủ
            </Link>
        </div>
    );
}
