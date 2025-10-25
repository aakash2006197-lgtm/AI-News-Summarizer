import React from 'react';

function URLInput({ url, setUrl, handleSummarize, handleClear, loading }) {
  return (
    <div className="glass rounded-3xl shadow-2xl p-8 sm:p-10 mb-8 fade-in border-2 border-purple-200 hover:border-pink-300 transition-all duration-300">
      <form onSubmit={handleSummarize}>
        <div className="mb-6">
          <label htmlFor="url-input" className="block text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            ✨ News Article URL
          </label>
          <input
            id="url-input"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/amazing-news-article"
            className="w-full px-6 py-4 border-3 border-purple-300 rounded-2xl focus:ring-4 focus:ring-purple-400 focus:border-purple-500 outline-none transition-all text-gray-800 placeholder-purple-400 font-medium text-lg shadow-lg"
            disabled={loading}
          />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="flex-1 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 hover:from-purple-700 hover:via-pink-700 hover:to-orange-700 text-white font-bold text-lg py-4 px-8 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 disabled:transform-none disabled:hover:scale-100 neon-glow"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                ✨ Processing Magic...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                🚀 Summarize Now!
              </span>
            )}
          </button>
          
          <button
            type="button"
            onClick={handleClear}
            disabled={loading}
            className="sm:w-auto bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white font-bold text-lg py-4 px-8 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl transform hover:scale-105"
          >
            🗑️ Clear
          </button>
        </div>
      </form>
    </div>
  );
}

export default URLInput;
