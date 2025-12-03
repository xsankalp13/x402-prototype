import type { NewsArticle } from '../types';

const API_URL = 'http://localhost:3000/api';

export const fetchNews = async (): Promise<NewsArticle[]> => {
    const response = await fetch(`${API_URL}/news`);
    if (!response.ok) {
        throw new Error('Failed to fetch news');
    }
    return response.json();
};

export const fetchNewsById = async (id: string): Promise<NewsArticle> => {
    const response = await fetch(`${API_URL}/news/${id}`);
    if (!response.ok) {
        throw new Error('Failed to fetch news article');
    }
    return response.json();
};
