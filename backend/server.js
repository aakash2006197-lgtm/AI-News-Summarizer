const express = require('express');
const cors = require('cors');
const axios = require('axios');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'News Summarizer API is running' });
});

// Extract article text from URL
async function extractArticleText(url) {
  try {
    // Using a simple fetch approach
    // In production, consider using a library like 'article-extractor' or 'node-readability'
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });

    const html = response.data;
    
    // Simple text extraction (removes HTML tags)
    // This is a basic implementation - consider using cheerio or jsdom for better extraction
    const text = html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Limit text length to avoid token limits
    const maxLength = 12000;
    return text.substring(0, maxLength);
  } catch (error) {
    console.error('Error extracting article:', error.message);
    throw new Error('Failed to fetch article content. Please ensure the URL is accessible.');
  }
}

// Summarize article endpoint
app.post('/api/summarize', async (req, res) => {
  try {
    const { url } = req.body;

    // Validation
    if (!url) {
      return res.status(400).json({ 
        error: 'URL is required',
        message: 'Please provide a valid news article URL' 
      });
    }

    // Validate URL format
    try {
      new URL(url);
    } catch (e) {
      return res.status(400).json({ 
        error: 'Invalid URL',
        message: 'Please provide a valid URL format' 
      });
    }

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ 
        error: 'Configuration error',
        message: 'OpenAI API key is not configured' 
      });
    }

    console.log(`Processing article: ${url}`);

    // Extract article text
    const articleText = await extractArticleText(url);

    if (!articleText || articleText.length < 100) {
      return res.status(400).json({ 
        error: 'Extraction failed',
        message: 'Could not extract sufficient content from the article' 
      });
    }

    console.log(`Extracted ${articleText.length} characters`);

    // Generate summary using OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional news summarizer. Provide clear, concise, and informative summaries of news articles. Focus on the key points, main facts, and important details. Use bullet points when appropriate.'
        },
        {
          role: 'user',
          content: `Please summarize the following news article in a clear and concise manner:\n\n${articleText}`
        }
      ],
      max_tokens: 500,
      temperature: 0.5,
    });

    const summary = completion.choices[0].message.content.trim();

    console.log('Summary generated successfully');

    res.json({
      success: true,
      summary,
      url,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error in /api/summarize:', error);

    // Handle specific error types
    if (error.message.includes('Failed to fetch article')) {
      return res.status(400).json({
        error: 'Fetch error',
        message: error.message
      });
    }

    if (error.status === 401 || error.message.includes('API key')) {
      return res.status(500).json({
        error: 'API authentication failed',
        message: 'Invalid or missing OpenAI API key'
      });
    }

    if (error.status === 429) {
      return res.status(429).json({
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.'
      });
    }

    res.status(500).json({
      error: 'Server error',
      message: 'An unexpected error occurred while processing your request'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: 'Something went wrong on the server'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: 'The requested endpoint does not exist'
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
});
