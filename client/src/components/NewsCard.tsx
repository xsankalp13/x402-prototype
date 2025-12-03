import React from 'react';
import { Link } from 'react-router-dom';
import type { NewsArticle } from '../types';

interface NewsCardProps {
    article: NewsArticle;
}

const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
    return (
        <Link to={`/article/${article.id}`} className="block group">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 h-full flex flex-col">
                <div className="relative h-48">
                    <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {article.isPremium && (
                        <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                            Premium
                        </div>
                    )}
                    <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                        {article.category}
                    </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center text-xs text-gray-500 mb-2">
                        <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                        <span className="mx-1">•</span>
                        <span>{article.author}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-yellow-600 transition-colors">
                        {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3">
                        {article.summary}
                    </p>
                </div>
            </div>
        </Link>
    );
};

export default NewsCard;
