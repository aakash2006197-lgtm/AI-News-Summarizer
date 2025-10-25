import React, { useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import URLInput from './components/URLInput';
import SummaryDisplay from './components/SummaryDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import Footer from './components/Footer';

function App() {
  const [url, setUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const handleSummarize = async (e) => {
    e.preventDefault();
    
    // Reset states
    setError('');
    setSummary('');
    
    // Validation
    if (!url.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch (err) {
      setError('Please enter a valid URL format (e.g., https://example.com/article)');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/summarize`, {
        url: url.trim()
      }, {
        timeout: 60000, // 60 seconds timeout
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.data.success) {
        setSummary(response.data.summary);
      } else {
        setError('Failed to generate summary. Please try again.');
      }
    } catch (err) {
      console.error('Error:', err);
      
      if (err.code === 'ECONNABORTED') {
        setError('Request timeout. The article might be too large or the server is slow.');
      } else if (err.response) {
        // Server responded with error
        const message = err.response.data?.message || err.response.data?.error || 'An error occurred';
        setError(message);
      } else if (err.request) {
        // Request made but no response
        setError('Cannot connect to the server. Please ensure the backend is running.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setUrl('');
    setSummary('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 animate-gradient flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-8 sm:mb-12 fade-in">
            <div className="mb-6 animate-float">
              <span className="text-7xl sm:text-8xl md:text-9xl filter drop-shadow-2xl">🎨</span>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-4 gradient-text">
              AI News Summarizer
            </h1>
            <p className="text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 font-semibold max-w-2xl mx-auto">
              ✨ Paste any news article URL and get an instant AI-powered summary ✨
            </p>
          </div>

          {/* Input Section */}
          <URLInput
            url={url}
            setUrl={setUrl}
            handleSummarize={handleSummarize}
            handleClear={handleClear}
            loading={loading}
          />

          {/* Error Message */}
          {error && <ErrorMessage message={error} onClose={() => setError('')} />}

          {/* Loading State */}
          {loading && <LoadingSpinner />}

          {/* Summary Display */}
          {summary && !loading && (
            <SummaryDisplay 
              summary={summary} 
              url={url}
              onClear={handleClear}
            />
          )}

          {/* Features Section */}
          {!summary && !loading && !error && (
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="glass rounded-2xl p-8 shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 hover:-rotate-1 animate-slide-up border-2 border-purple-200">
                <div className="text-5xl mb-4 animate-bounce-slow">🤖</div>
                <h3 className="font-bold text-2xl mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">AI-Powered</h3>
                <p className="text-gray-700 font-medium">
                  Uses advanced OpenAI technology to generate accurate summaries
                </p>
              </div>
              <div className="glass rounded-2xl p-8 shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 transform hover:scale-105 animate-slide-up border-2 border-pink-200" style={{animationDelay: '0.1s'}}>
                <div className="text-5xl mb-4 animate-bounce-slow" style={{animationDelay: '0.2s'}}>⚡</div>
                <h3 className="font-bold text-2xl mb-3 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">Fast & Easy</h3>
                <p className="text-gray-700 font-medium">
                  Get summaries in seconds. Just paste a URL and click summarize
                </p>
              </div>
              <div className="glass rounded-2xl p-8 shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-105 hover:rotate-1 animate-slide-up border-2 border-orange-200" style={{animationDelay: '0.2s'}}>
                <div className="text-5xl mb-4 animate-bounce-slow" style={{animationDelay: '0.4s'}}>🌈</div>
                <h3 className="font-bold text-2xl mb-3 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Beautiful</h3>
                <p className="text-gray-700 font-medium">
                  Stunning colorful interface that's a joy to use every day
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
