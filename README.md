# RAISEC Career Guidance API

A Node.js API that provides personalized career guidance based on RAISEC personality traits using Google's Gemini AI.

## 🚀 Quick Deploy to Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## Features

- **RAISEC Personality Support**: Handles all 6 RAISEC traits (R, A, I, S, E, C)
- **Personalized Responses**: Each trait has a unique prompt template
- **College Encouragement**: Softly motivates users toward higher education
- **Error Handling**: Comprehensive validation and error responses
- **Health Monitoring**: Built-in health check endpoints

## RAISEC Traits Supported

- **R (Realistic)**: Practical, hands-on, problem-solving
- **A (Artistic)**: Imaginative, expressive, creative
- **I (Investigative)**: Analytical, curious, thoughtful
- **S (Social)**: Supportive, empathetic, people-oriented
- **E (Enterprising)**: Energetic, persuasive, leadership-focused
- **C (Conventional)**: Organized, detail-oriented, structured

## API Endpoints

### POST /api/career-guidance
Main endpoint for getting career guidance.

**Request Body:**
```json
{
  "trait": "R",
  "question": "which course is good for me engineer or teacher"
}
```

**Response:**
```json
{
  "response": "Based on your Realistic personality type, you tend to be practical and hands-on..."
}
```

### GET /api/health
Health check endpoint.

### GET /api/info
Get API information and supported traits.

## Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env` (if exists)
   - Or ensure `.env` contains your Gemini API key

4. Start the server:
   ```bash
   npm start
   ```
   
   For development with auto-reload:
   ```bash
   npm run dev
   ```

## Environment Variables

- `GEMINI_API_KEY`: Your Google Gemini API key (required)
- `PORT`: Server port (default: 3001, Render sets this automatically)
- `NODE_ENV`: Environment mode (development/production)

## Deployment

### Local Development

1. Clone this repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and add your Gemini API key
4. Start the server: `npm start`

### Deploy to Render

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment instructions.

**Quick Steps:**
1. Push code to GitHub
2. Connect repository to Render
3. Set `GEMINI_API_KEY` environment variable
4. Deploy!

Your API will be available at `https://your-app-name.onrender.com`

## Usage Examples

### Using curl:
```bash
curl -X POST http://localhost:3001/api/career-guidance \
  -H "Content-Type: application/json" \
  -d '{"trait": "R", "question": "which course is good for me engineer or teacher"}'
```

### Using JavaScript fetch:
```javascript
const response = await fetch('http://localhost:3001/api/career-guidance', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    trait: 'R',
    question: 'which course is good for me engineer or teacher'
  })
});

const data = await response.json();
console.log(data.response);
```

## Error Handling

The API provides detailed error messages for:
- Missing required fields
- Invalid trait values
- Empty questions
- API authentication issues
- Rate limiting
- Server errors

## Dependencies

- **express**: Web framework
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **@google/generative-ai**: Google Gemini AI integration

## Development

The API is built with:
- Node.js and Express
- Google Gemini AI for intelligent responses
- Comprehensive input validation
- Error handling and logging
- RESTful design principles

## License

MIT
