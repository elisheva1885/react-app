import React, { useEffect, useState } from 'react';
import { Card } from 'primereact/card';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

const NewsFeed = () => {
    const [articles, setArticles] = useState([]);
    const API_KEY = "8a2bd3aaa2694ae980d7cb81657f240c";

    useEffect(() => {
        fetch(`https://newsapi.org/v2/everything?q=tesla&from=2025-08-18&sortBy=publishedAt&apiKey=${API_KEY}`)
            .then(res => res.json())
            .then(data => setArticles(data.articles))
            .catch(err => console.error(err));
    }, []);

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', padding: '1rem' }}>
            {articles.map((article, index) => (
                <Card key={index} title={article.title} style={{ width: '300px' }}>
                    {article.urlToImage && <img src={article.urlToImage} alt={article.title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />}
                    <p>{article.description}</p>
                    {/* <a href={article.url} target="_blank" rel="noopener noreferrer">קרא עוד</a> */}
                </Card>
            ))}
        </div>
    );
};

export default NewsFeed;
