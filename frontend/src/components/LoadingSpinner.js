import React from 'react';

function LoadingSpinner() {
  return (
    <div className="glass rounded-3xl shadow-2xl p-12 sm:p-16 text-center fade-in border-2 border-purple-200">
      <div className="flex flex-col items-center justify-center">
        <div className="relative mb-8">
          <div className="w-24 h-24 border-8 border-purple-200 border-t-purple-600 border-r-pink-600 border-b-orange-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl animate-pulse">✨</span>
          </div>
        </div>
        <h3 className="text-3xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-3">
          🔮 Analyzing Article...
        </h3>
        <p className="text-lg text-gray-700 max-w-md font-semibold">
          Our AI is reading and summarizing the article with magical powers! ✨
        </p>
        <div className="mt-8 flex gap-3">
          <div className="w-4 h-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full animate-bounce"></div>
          <div className="w-4 h-4 bg-gradient-to-r from-pink-600 to-orange-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-4 h-4 bg-gradient-to-r from-orange-600 to-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
        <div className="mt-8 text-6xl animate-float">
          🎨🤖📰
        </div>
      </div>
    </div>
  );
}

export default LoadingSpinner;
