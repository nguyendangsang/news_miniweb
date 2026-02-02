# NewsWeb - Modern News Aggregator

A modern, high-performance news website built with **Next.js 15**, featuring automatic RSS feed integration and a sleek dark mode interface.

![NewsWeb Demo](https://images.unsplash.com/photo-1504384308090-c54be3855833?q=80&w=1200&auto=format&fit=crop)

## 🚀 Key Features

-   **📰 Multi-Source News:** Aggregates news automatically from **VnExpress RSS feeds** across Technology, Business, and Lifestyle categories (updated hourly).
-   **🔍 Smart Search:** Fast and efficient article search by keywords.
-   **🌙 Dark Mode:** Automatic light/dark theme based on system preferences with manual toggle, no flash of unstyled content (FOUC).
-   **📱 Fully Responsive:** Beautiful display across all devices - mobile, tablet, and desktop.
-   **⚡ High Performance:** Leverages Next.js App Router and Server Components for blazing-fast page loads.
-   **🔍 SEO Optimized:** Auto-generates `sitemap.xml`, `robots.txt`, and proper meta tags for each article.

## 🛠️ Tech Stack

-   **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
-   **Language:** JavaScript (React)
-   **Styling:** Vanilla CSS (lightweight, no heavy CSS frameworks)
-   **Data Fetching:** `rss-parser` for RSS feed integration
-   **Fonts:** Geist Sans & Mono

## 📦 Installation & Local Development

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/username/news-web.git
    cd news-web
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open `http://localhost:3000` in your browser to see the result.

## 🌐 Deployment

This project is optimized for easy deployment on **Vercel**:

1.  Push your code to GitHub.
2.  Create a new project on Vercel and import your repository.
3.  Click **Deploy**.
4.  See detailed deployment instructions in [DEPLOY.md](./DEPLOY.md).

## 📂 Project Structure

```
news-web/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── [category]/   # Dynamic category pages
│   │   ├── post/         # Article detail pages
│   │   ├── search/       # Search functionality
│   │   └── contact/      # Contact page
│   ├── components/       # Reusable React components
│   └── utils/            # Utility functions (RSS parser, etc.)
├── public/               # Static assets
└── package.json          # Project dependencies
```

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request or open an Issue if you find any bugs or have suggestions.

---
© 2025 NewsWeb. Built with ❤️ using Next.js.
