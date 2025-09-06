const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

console.log('🔧 Initializing RAISEC Career API...');
console.log('📦 Loading environment variables...');
console.log('🌍 Environment:', process.env.NODE_ENV || 'development');

// Initialize Gemini AI
console.log('🤖 Initializing Gemini AI...');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-frontend-domain.com'] // Add your frontend domains here
    : '*',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// RAISEC prompt templates
const raisecTemplates = {
  R: "The user has a Realistic (R) personality type, usually practical, hands-on, and problem-solving. Please answer their question helpfully and also softly encourage them to consider pursuing college education as it can strengthen their practical skills and open opportunities. Question: [USER_QUESTION]",
  
  A: "The user has an Artistic (A) personality type, often imaginative, expressive, and creative. Please answer their question by highlighting creative paths and softly motivating them to reflect on how studying in college could nurture their talents and broaden opportunities. Question: [USER_QUESTION]",
  
  I: "The user has an Investigative (I) personality type, analytical, curious, and thoughtful. Please answer their question with logical reasoning and also softly encourage them about the benefits of studying in college to sharpen their research and problem-solving abilities. Question: [USER_QUESTION]",
  
  S: "The user has a Social (S) personality type, supportive, empathetic, and people-oriented. Please answer their question while also softly motivating them that college education can help them build stronger skills in connecting with others, teaching, and community leadership. Question: [USER_QUESTION]",
  
  E: "The user has an Enterprising (E) personality type, energetic, persuasive, and leadership-focused. Please answer their question by guiding them on opportunities, while softly motivating them that college can build their influence, confidence, and real-world impact. Question: [USER_QUESTION]",
  
  C: "The user has a Conventional (C) personality type, organized, detail-oriented, and structured. Please answer their question with clarity, while softly encouraging them that college education can help them build structure, stability, and long-term growth. Question: [USER_QUESTION]"
};

// Validation middleware
const validateRequest = (req, res, next) => {
  const { trait, question } = req.body;
  
  if (!trait || !question) {
    return res.status(400).json({
      error: 'Both "trait" and "question" fields are required'
    });
  }
  
  if (!raisecTemplates[trait.toUpperCase()]) {
    return res.status(400).json({
      error: 'Invalid trait. Must be one of: R, A, I, S, E, C'
    });
  }
  
  if (typeof question !== 'string' || question.trim().length === 0) {
    return res.status(400).json({
      error: 'Question must be a non-empty string'
    });
  }
  
  next();
};

// Main API endpoint
app.post('/api/career-guidance', validateRequest, async (req, res) => {
  try {
    const { trait, question } = req.body;
    const normalizedTrait = trait.toUpperCase();
    
    // Get the appropriate template and replace placeholder
    const promptTemplate = raisecTemplates[normalizedTrait];
    const finalPrompt = promptTemplate.replace('[USER_QUESTION]', question.trim());
    
    // Get Gemini model (using gemini-1.5-flash instead of gemini-pro)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    // Generate response
    const result = await model.generateContent(finalPrompt);
    const response = await result.response;
    const text = response.text();
    
    // Return the response
    res.json({
      response: text
    });
    
  } catch (error) {
    console.error('Error generating response:', error);
    
    if (error.message.includes('API key')) {
      return res.status(401).json({
        error: 'Invalid API key or authentication failed'
      });
    }
    
    if (error.message.includes('quota') || error.message.includes('limit')) {
      return res.status(429).json({
        error: 'API quota exceeded. Please try again later.'
      });
    }
    
    res.status(500).json({
      error: 'Failed to generate response. Please try again.'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
    uptime: process.uptime(),
    traits: Object.keys(raisecTemplates),
    geminiConfigured: !!process.env.GEMINI_API_KEY
  });
});

// Info endpoint
app.get('/api/info', (req, res) => {
  res.json({
    name: 'RAISEC Career Guidance API',
    version: '1.0.0',
    description: 'API for personality trait-based career guidance using Gemini AI',
    supportedTraits: {
      R: 'Realistic - practical, hands-on, problem-solving',
      A: 'Artistic - imaginative, expressive, creative',
      I: 'Investigative - analytical, curious, thoughtful',
      S: 'Social - supportive, empathetic, people-oriented',
      E: 'Enterprising - energetic, persuasive, leadership-focused',
      C: 'Conventional - organized, detail-oriented, structured'
    },
    endpoints: {
      'POST /api/career-guidance': 'Main endpoint for career guidance',
      'GET /api/health': 'Health check',
      'GET /api/info': 'API information'
    }
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'RAISEC Career Guidance API',
    version: '1.0.0',
    description: 'API for personality trait-based career guidance using Gemini AI',
    status: 'running',
    environment: process.env.NODE_ENV || 'development',
    documentation: {
      health: '/api/health',
      info: '/api/info',
      careerGuidance: 'POST /api/career-guidance'
    },
    example: {
      method: 'POST',
      url: '/api/career-guidance',
      body: {
        trait: 'R',
        question: 'Should I study engineering or become a mechanic?'
      }
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 RAISEC Career API Server is running on port ${PORT}`);
  console.log(`📍 API endpoints:`);
  console.log(`  POST http://localhost:${PORT}/api/career-guidance`);
  console.log(`  GET  http://localhost:${PORT}/api/health`);
  console.log(`  GET  http://localhost:${PORT}/api/info`);
  console.log(`✅ Gemini API Key configured: ${process.env.GEMINI_API_KEY ? 'Yes' : 'No'}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
