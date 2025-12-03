import React, { useEffect, useState } from 'react';
import { fetchNews } from '../services/api';
import type { NewsArticle } from '../types';
import NewsCard from '../components/NewsCard';
import HeroSection from '../components/HeroSection';

const Home: React.FC = () => {
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadNews = async () => {
            try {
                const data = await fetchNews();
                setNews(data);
            } catch (err) {
                setError('Failed to load news');
            } finally {
                setLoading(false);
            }
        };

        loadNews();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center text-red-500 py-12">
                {error}
            </div>
        );
    }

    if (news.length === 0) {
        return <div className="text-center py-12">No news available</div>;
    }

    const featuredArticle = news[0];
    const otherArticles = news.slice(1);

    return (
        <div>
            <HeroSection article={featuredArticle} />

            <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Latest News</h2>
                <div className="flex space-x-2">
                    <button className="text-gray-400 hover:text-gray-900">
                        <span className="sr-only">Previous</span>
                        ←
                    </button>
                    <button className="text-gray-400 hover:text-gray-900">
                        <span className="sr-only">Next</span>
                        →
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherArticles.map((article) => (
                    <NewsCard key={article.id} article={article} />
                ))}
            </div>
        </div>
    );
};

export default Home;
