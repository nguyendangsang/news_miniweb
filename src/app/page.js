import Hero from "@/components/Hero";
import NewsGrid from "@/components/NewsGrid";
import { getRSSFeed } from "@/utils/rss";

export const revalidate = 3600; // Revalidate every hour

export default async function Home() {
  const rssPosts = await getRSSFeed();

  // Use only RSS posts
  const allPosts = rssPosts;

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <Hero />

      <div style={{ marginBottom: '3rem' }}>
        <h2 className="section-title">Tin mới nhất</h2>
        <NewsGrid posts={allPosts} />
      </div>
    </div>
  );
}
