import React from 'react';
import { Link } from 'react-router-dom';
import type { NewsArticle } from '../types';

interface HeroSectionProps {
    article: NewsArticle;
}

const HeroSection: React.FC<HeroSectionProps> = ({ article }) => {
    return (
        <Link to={`/article/${article.id}`} className="block">
            <div className="relative h-[500px] w-full rounded-2xl overflow-hidden mb-12 group cursor-pointer">
                <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />

                <div className="absolute bottom-0 left-0 p-8 w-full md:w-2/3">
                    <div className="flex items-center space-x-2 mb-4">
                        <span className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase">
                            {article.category}
                        </span>
                        {article.isPremium && (
                            <span className="bg-white text-yellow-600 text-xs font-bold px-3 py-1 rounded-full uppercase border border-yellow-500">
                                Premium
                            </span>
                        )}
                        <span className="text-gray-300 text-sm">
                            {new Date(article.publishedAt).toLocaleDateString()}
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight group-hover:text-yellow-400 transition-colors">
                        {article.title}
                    </h1>

                    <p className="text-gray-200 text-lg mb-6 line-clamp-2">
                        {article.summary}
                    </p>

                    <div className="flex items-center text-white">
                        <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center mr-3">
                            {article.author.charAt(0)}
                        </div>
                        <span className="font-medium">{article.author}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default HeroSection;
