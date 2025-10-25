import React, { useState } from 'react';

function SummaryDisplay({ summary, url, onClear }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass rounded-3xl shadow-2xl p-8 sm:p-10 fade-in border-2 border-green-200 animate-scale-in">
      <div className="flex items-center justify-between mb-6 pb-6 border-b-2 border-gradient-to-r from-purple-200 to-pink-200">
        <h2 className="text-4xl font-black bg-gradient-to-r from-green-600 via-teal-600 to-blue-600 bg-clip-text text-transparent flex items-center">
          ✅ Summary Ready!
        </h2>
        <div className="flex gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-xl transform hover:scale-110"
            title="Copy to clipboard"
          >
            {copied ? (
              <>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Copied! 🎉
              </>
            ) : (
              <>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                📋 Copy
              </>
            )}
          </button>
          <button
            onClick={onClear}
            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 shadow-xl transform hover:scale-110"
            title="Clear summary"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
            🗑️ Clear
          </button>
        </div>
      </div>
      
      <div className="mb-6 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl">
        <p className="text-sm font-bold text-purple-700 mb-2">📰 Source Article:</p>
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-purple-600 font-semibold break-all hover:underline transition-colors"
        >
          {url}
        </a>
      </div>

      <div className="prose prose-lg max-w-none">
        <div className="text-gray-800 leading-relaxed whitespace-pre-wrap bg-white/50 p-6 rounded-2xl border-2 border-purple-100 font-medium text-lg">
          {summary}
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <span className="text-4xl animate-bounce-slow">🎉✨🎊</span>
      </div>
    </div>
  );
}

export default SummaryDisplay;
