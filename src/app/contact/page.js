import ContactForm from '@/components/ContactForm';

export const metadata = {
    title: 'Liên hệ - NewsWeb',
    description: 'Liên hệ với ban biên tập NewsWeb',
};

export default function ContactPage() {
    return (
        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', minHeight: '80vh' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 className="section-title" style={{ marginBottom: '1rem' }}>Liên hệ</h1>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                    Bạn có câu hỏi, góp ý hoặc muốn hợp tác? Hãy để lại tin nhắn cho chúng tôi.
                    Đội ngũ NewsWeb sẽ phản hồi sớm nhất có thể.
                </p>

                <div style={{
                    background: 'var(--surface)',
                    padding: '2rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--shadow-sm)'
                }}>
                    <ContactForm />
                </div>

                <div style={{ marginTop: '4rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>📍 Địa chỉ</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Tòa nhà TechHub, Quận 1, TP. Hồ Chí Minh</p>
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>📧 Email</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>contact@newsweb.com</p>
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>📞 Hotline</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>0909 123 456</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
