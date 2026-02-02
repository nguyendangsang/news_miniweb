import Parser from 'rss-parser';

const parser = new Parser({
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    },
});

export const getRSSFeed = async (filterCategory = null) => {
    let feeds = [
        { url: 'https://vnexpress.net/rss/so-hoa.rss', category: 'Công nghệ', idPrefix: 'tech' },
        { url: 'https://vnexpress.net/rss/kinh-doanh.rss', category: 'Kinh doanh', idPrefix: 'biz' },
        { url: 'https://vnexpress.net/rss/doi-song.rss', category: 'Đời sống', idPrefix: 'life' }
    ];

    if (filterCategory) {
        feeds = feeds.filter(f => f.category === filterCategory);
    }

    try {
        const feedPromises = feeds.map(async (feedInfo) => {
            try {
                const feed = await parser.parseURL(feedInfo.url);
                return feed.items.map((item, index) => {
                    // Extract image
                    const imgMatch = item.contentSnippet?.match(/src="([^"]+)"/) ||
                        item.content?.match(/src="([^"]+)"/) ||
                        item.description?.match(/src="([^"]+)"/);

                    const imageUrl = imgMatch ? imgMatch[1] : 'https://images.unsplash.com/photo-1504384308090-c54be3855833?q=80&w=1200&auto=format&fit=crop';

                    // Clean excerpt
                    const cleanExcerpt = item.contentSnippet?.replace(/<[^>]+>/g, '').substring(0, 150) + '...' || '';

                    return {
                        id: `rss-${feedInfo.idPrefix}-${index}`,
                        title: item.title,
                        category: feedInfo.category,
                        author: item.creator || 'VnExpress',
                        date: new Date(item.pubDate).toLocaleDateString('vi-VN'),
                        image: imageUrl,
                        excerpt: cleanExcerpt,
                        content: item.content || item.description,
                        originalLink: item.link,
                        pubDate: new Date(item.pubDate) // For sorting
                    };
                });
            } catch (err) {
                console.error(`Error fetching ${feedInfo.category}:`, err.message || err);
                return [];
            }
        });

        const results = await Promise.all(feedPromises);
        const allPosts = results.flat();

        // Sort by date (newest first)
        return allPosts.sort((a, b) => b.pubDate - a.pubDate);

    } catch (error) {
        console.error('Error fetching RSS:', error);
        return [];
    }
};
