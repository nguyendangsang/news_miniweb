
const Parser = require('rss-parser');

const parser = new Parser();

const feeds = [
    { url: 'https://vnexpress.net/rss/so-hoa.rss', category: 'Công nghệ' }
];

(async () => {
    for (const feedInfo of feeds) {
        try {
            console.log(`Fetching ${feedInfo.url}...`);
            const feed = await parser.parseURL(feedInfo.url);
            console.log(`Success: Found ${feed.items.length} items`);
        } catch (err) {
            console.error(`Error fetching ${feedInfo.category}:`, err);
        }
    }
})();
