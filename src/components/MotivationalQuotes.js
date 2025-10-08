import React, { useState, useEffect } from 'react';
import { getRandomQuote } from '../utils/motivationalQuotes';
import '../styles/MotivationalQuotes.css';

const MotivationalQuotes = () => {
  const [quote, setQuote] = useState(getRandomQuote());

  useEffect(() => {
    const interval = setInterval(() => {
      setQuote(getRandomQuote());
    }, 30000); // Change every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="motivational-quotes">
      <div className="quote-icon">💡</div>
      <blockquote className="quote-text">"{quote.text}"</blockquote>
      <cite className="quote-author">— {quote.author}</cite>
    </div>
  );
};

export default MotivationalQuotes;
