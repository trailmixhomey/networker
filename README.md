# Alumni Finder Chatbot

An intelligent alumni search chatbot that helps you find alumni from specific schools, with specific job titles, or at specific companies using natural language queries. Built with React, OpenAI, and CoreSignal APIs.

## Features

- 🔍 Natural language search queries (e.g., "Find Stanford alumni working as software engineers at Google")
- 🎓 Filter by school, company, job title, and graduation year
- 💬 Ask questions about found profiles (e.g., "Who played a sport?", "Who works in AI?")
- 🔗 Get LinkedIn profile links for networking
- 📊 View comprehensive profile information including education, experience, and activities

## Prerequisites

- Node.js (v16 or higher)
- npm
- OpenAI API key
- CoreSignal API key

## Setup

1. **Clone the repository:**
   ```bash
   git clone git@github.com:trailmixhomey/networker.git
   cd networker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your API keys:
   ```
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   VITE_CORESIGNAL_API_KEY=your_coresignal_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:5173`

## Usage

### Search Examples

- "Find Stanford alumni working as software engineers"
- "Who from Harvard works at Google?"
- "MIT grads who are product managers at Amazon"
- "Stanford alumni who graduated in the last 3 years"
- "Berkeley grads working at startups"

### Question Examples (after searching)

Once you've performed a search, you can ask follow-up questions about the results:

- "Who played a sport at Stanford?"
- "Who has experience in AI or machine learning?"
- "Who is located in San Francisco?"
- "Summarize their backgrounds"

## Tech Stack

- **Frontend:** React with Vite
- **AI:** OpenAI GPT-4 for natural language processing
- **Data:** CoreSignal API for LinkedIn profile data
- **Styling:** CSS

## Project Structure

```
/
├── src/
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # React entry point
│   ├── styles.css           # Styling
│   └── services/
│       ├── openai.js        # OpenAI API integration
│       └── coresignal.js    # CoreSignal API integration
├── index.html               # HTML entry point
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies and scripts
└── .env                     # Environment variables (not in git)
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### API Proxy

The app uses a Vite proxy to handle CORS for the CoreSignal API during development. See `vite.config.js` for configuration.

## License

MIT

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.
# networker
