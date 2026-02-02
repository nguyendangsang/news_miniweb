"use client";

import { useState } from 'react';
import styles from './ContactForm.module.css';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // In a real app, you would send data to an API route here
        console.log('Form submitted:', formData);

        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });

        // Reset status after 3 seconds
        setTimeout(() => setStatus('idle'), 3000);
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.grid}>
                <div className={styles.field}>
                    <label htmlFor="name" className={styles.label}>Họ và tên</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        placeholder="Nguyễn Văn A"
                    />
                </div>
                <div className={styles.field}>
                    <label htmlFor="email" className={styles.label}>Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={styles.input}
                        placeholder="email@example.com"
                    />
                </div>
            </div>

            <div className={styles.field}>
                <label htmlFor="subject" className={styles.label}>Tiêu đề</label>
                <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="Bạn cần hỗ trợ gì?"
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="message" className={styles.label}>Nội dung</label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className={styles.textarea}
                    placeholder="Nhập nội dung tin nhắn..."
                    rows={5}
                />
            </div>

            <button
                type="submit"
                className={`${styles.button} ${status === 'submitting' ? styles.loading : ''}`}
                disabled={status === 'submitting'}
            >
                {status === 'submitting' ? 'Đang gửi...' : 'Gửi tin nhắn'}
            </button>

            {status === 'success' && (
                <div className={styles.success}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                    Tin nhắn của bạn đã được gửi thành công!
                </div>
            )}
        </form>
    );
}
