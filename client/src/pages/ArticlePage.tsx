import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchNewsById } from '../services/api';
import type { NewsArticle } from '../types';

const ArticlePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [article, setArticle] = useState<NewsArticle | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadArticle = async () => {
            if (!id) return;
            try {
                const data = await fetchNewsById(id);
                setArticle(data);
            } catch (err) {
                setError('Failed to load article');
            } finally {
                setLoading(false);
            }
        };

        loadArticle();
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
            </div>
        );
    }

    if (error || !article) {
        return (
            <div className="text-center py-12">
                <p className="text-red-500 mb-4">{error || 'Article not found'}</p>
                <Link to="/" className="text-yellow-600 hover:underline">Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link to="/" className="inline-flex items-center text-gray-500 hover:text-yellow-600 mb-6 transition-colors">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to News
            </Link>

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="relative h-[400px] w-full">
                    <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-8">
                        <div className="flex items-center space-x-3 mb-4">
                            <span className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase">
                                {article.category}
                            </span>
                            {article.isPremium && (
                                <span className="bg-white text-yellow-600 text-xs font-bold px-3 py-1 rounded-full uppercase border border-yellow-500">
                                    Premium
                                </span>
                            )}
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                            {article.title}
                        </h1>
                    </div>
                </div>

                <div className="p-8 md:p-12">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-8 mb-8">
                        <div className="flex items-center">
                            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-500 mr-4">
                                {article.author.charAt(0)}
                            </div>
                            <div>
                                <p className="font-bold text-gray-900">{article.author}</p>
                                <p className="text-sm text-gray-500">Journalist</p>
                            </div>
                        </div>
                        <div className="text-right text-sm text-gray-500">
                            <p>Published on</p>
                            <p className="font-medium text-gray-900">
                                {new Date(article.publishedAt).toLocaleDateString(undefined, {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </p>
                        </div>
                    </div>

                    <div className="prose prose-lg max-w-none text-gray-600">
                        <p className="text-xl text-gray-800 leading-relaxed mb-8 font-medium">
                            {article.summary}
                        </p>
                        <div className="space-y-6">
                            {article.content.split('\n\n').map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArticlePage;
