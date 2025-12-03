export interface NewsArticle {
    id: string;
    title: string;
    summary: string;
    content: string;
    category: string;
    author: string;
    publishedAt: string;
    imageUrl: string;
    isPremium: boolean;
}

export const newsArticles: NewsArticle[] = [
    {
        id: '1',
        title: 'The Future of AI in Healthcare: A Revolution',
        summary: 'How artificial intelligence is transforming patient care and diagnostics.',
        content: 'Artificial Intelligence is reshaping the landscape of healthcare...',
        category: 'Technology',
        author: 'Dr. Sarah Smith',
        publishedAt: '2023-10-27T10:00:00Z',
        imageUrl: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?q=80&w=1596&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        isPremium: false,
    },
    {
        id: '2',
        title: 'Global Markets Rally as Inflation Cools',
        summary: 'Stock markets hit new highs as latest economic data shows promise.',
        content: 'Investors are celebrating as the latest inflation reports indicate a cooling economy...',
        category: 'Finance',
        author: 'James Bond',
        publishedAt: '2023-10-26T14:30:00Z',
        imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        isPremium: true,
    },
    {
        id: '3',
        title: 'Sustainable Living: Tips for a Greener Home',
        summary: 'Simple changes you can make to reduce your carbon footprint.',
        content: 'Living sustainably doesn\'t have to be difficult. Here are 10 easy tips...',
        category: 'Lifestyle',
        author: 'Emma Green',
        publishedAt: '2023-10-25T09:15:00Z',
        imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1680&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        isPremium: false,
    },
    {
        id: '4',
        title: 'Exclusive: Inside the Mars Mission Training',
        summary: 'A behind-the-scenes look at how astronauts are preparing for the red planet.',
        content: 'We gained exclusive access to the training facility where the next generation of astronauts...',
        category: 'Science',
        author: 'Robert Star',
        publishedAt: '2023-10-24T11:00:00Z',
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
        isPremium: true,
    },
    {
        id: '5',
        title: 'Championship Finals: A Night to Remember',
        summary: 'The underdogs take the trophy in a stunning upset.',
        content: 'In a match that will be remembered for decades, the local team defeated the defending champions...',
        category: 'Sports',
        author: 'Mike Goal',
        publishedAt: '2023-10-23T20:45:00Z',
        imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
        isPremium: false,
    },
    {
        id: '6',
        title: 'The Art of Minimalist Design',
        summary: 'Why less is more in modern architecture and interior design.',
        content: 'Minimalism is not just a trend; it is a philosophy that emphasizes the essential...',
        category: 'Design',
        author: 'Laura White',
        publishedAt: '2023-10-22T16:20:00Z',
        imageUrl: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80',
        isPremium: true,
    }
];
