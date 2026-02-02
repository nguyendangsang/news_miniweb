import { posts } from '@/data/posts';
import { getRSSFeed } from '@/utils/rss';

const BASE_URL = 'https://news-web-demo.vercel.app'; // Thay bằng domain thật của bạn sau khi deploy

export default async function sitemap() {
    const rssPosts = await getRSSFeed();
    const allPosts = [...posts, ...rssPosts];

    const postUrls = allPosts.map((post) => ({
        url: `${BASE_URL}/post/${post.id}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.7,
    }));

    const categoryUrls = ['technology', 'business', 'lifestyle'].map((cat) => ({
        url: `${BASE_URL}/${cat}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.8,
    }));

    return [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: 'hourly',
            priority: 1,
        },
        ...categoryUrls,
        ...postUrls,
    ];
}
