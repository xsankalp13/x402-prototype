import express, { Request, Response } from 'express';
import cors from 'cors';
import { newsArticles } from './data/news';
import { paymentMiddleware, Network } from "x402-express";


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(paymentMiddleware(
    "0x02c22bd6b85e08dcada9359638464ff26b658089", // your receiving wallet address
    {  // Route configurations for protected endpoints
        "GET /api/news/[id]": {
            // USDC amount in dollars
            price: "$0.001",
            network: "base-sepolia",
        },
    },
    {
        url: "https://x402.org/facilitator", // Facilitator URL for Base Sepolia testnet.
    }
));

// Get all news (summary)
app.get('/api/news', (req: Request, res: Response) => {
    const summaries = newsArticles.map(({ content, ...rest }) => rest);
    res.json(summaries);
});


// Get news by ID
app.get('/api/news/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const article = newsArticles.find((a) => a.id === id);

    if (!article) {
        return res.status(404).json({ message: 'Article not found' });
    }

    res.json(article);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
