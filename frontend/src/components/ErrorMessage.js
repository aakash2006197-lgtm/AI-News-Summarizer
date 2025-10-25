import React from 'react';

function ErrorMessage({ message, onClose }) {
  return (
    <div className="bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500 rounded-2xl p-6 mb-6 fade-in shadow-xl animate-scale-in">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <div className="text-4xl animate-bounce">⚠️</div>
        </div>
        <div className="ml-4 flex-1">
          <h3 className="text-lg font-bold text-red-800 mb-1">Oops! Something went wrong</h3>
          <p className="text-base font-semibold text-red-700">
            {message}
          </p>
        </div>
        <div className="ml-auto pl-3">
          <button
            onClick={onClose}
            className="inline-flex text-red-400 hover:text-red-600 focus:outline-none transition-all transform hover:scale-125 duration-300"
          >
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ErrorMessage;
