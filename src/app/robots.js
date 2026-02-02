import { MetadataRoute } from 'next';

export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: '/search', // Không cần index trang kết quả tìm kiếm
        },
        sitemap: 'https://news-web-demo.vercel.app/sitemap.xml', // Thay bằng domain thật
    };
}
