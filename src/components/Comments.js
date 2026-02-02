"use client";

import { useEffect, useRef } from 'react';

export default function Comments() {
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;

        const script = document.createElement('script');
        script.src = "https://giscus.app/client.js";
        script.setAttribute("data-repo", "username/news-web"); // Thay bằng repo thật của bạn
        script.setAttribute("data-repo-id", "R_kgDOK..."); // Thay bằng ID thật
        script.setAttribute("data-category", "General");
        script.setAttribute("data-category-id", "DIC_kwDOK...");
        script.setAttribute("data-mapping", "pathname");
        script.setAttribute("data-strict", "0");
        script.setAttribute("data-reactions-enabled", "1");
        script.setAttribute("data-emit-metadata", "0");
        script.setAttribute("data-input-position", "bottom");
        script.setAttribute("data-theme", "preferred_color_scheme");
        script.setAttribute("data-lang", "vi");
        script.crossOrigin = "anonymous";
        script.async = true;

        ref.current.appendChild(script);

        return () => {
            if (ref.current) ref.current.innerHTML = '';
        };
    }, []);

    return (
        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
            <h3 className="section-title">Bình luận</h3>
            <div ref={ref} />
        </div>
    );
}
