import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass border-t-2 border-purple-200 mt-12">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-700 font-semibold text-center sm:text-left">
            © {currentYear} AI News Summarizer ✨ Powered by OpenAI 🤖
          </p>
          <div className="flex gap-6">
            <span className="text-gray-600 hover:text-purple-600 font-medium transition-colors cursor-pointer">
              Privacy 🔒
            </span>
            <span className="text-gray-600 hover:text-pink-600 font-medium transition-colors cursor-pointer">
              Terms 📜
            </span>
            <span className="text-gray-600 hover:text-orange-600 font-medium transition-colors cursor-pointer">
              About 💡
            </span>
          </div>
        </div>
        <div className="text-center mt-4">
          <p className="text-sm bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent font-bold">
            Made with 💖 using React, Tailwind CSS & OpenAI
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
