# Alumni Finder - Career Guide App

An intelligent chatbot that helps you find alumni from your school working at specific companies or in specific roles. Uses natural language processing to search LinkedIn profiles via the CoreSignal API.

## Features

- 🎓 Natural language alumni search
- 💼 Filter by job title and/or company
- 🔗 Direct LinkedIn profile links
- 🤖 AI-powered query understanding
- 📱 Beautiful gradient UI (works on web, iOS, and Android)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- **OpenAI API key** ([Get one here](https://platform.openai.com/api-keys))
- **CoreSignal API key** ([Sign up here](https://coresignal.com))

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Configure API Keys

#### OpenAI API Key (for query parsing)
Open `services/openai.js` and replace:
```javascript
const OPENAI_API_KEY = 'YOUR_OPENAI_API_KEY_HERE';
```

#### CoreSignal API Key (for alumni data)
Open `services/coresignal.js` and replace:
```javascript
const CORESIGNAL_API_KEY = 'YOUR_CORESIGNAL_API_KEY_HERE';
```

### 3. Start the app

For web:
```bash
npm run web
```

For iOS simulator:
```bash
npm run ios
```

For Android emulator:
```bash
npm run android
```

The web version will open at `http://localhost:19006`

## Usage Examples

Once the app is running, try queries like:

- "Find Stanford alumni working as software engineers"
- "Who from MIT works at Google?"
- "Harvard graduates who are product managers at Meta"
- "Yale alumni in data science roles"
- "Berkeley grads working at startups in San Francisco"

## How It Works

1. **Natural Language Processing**: Your query is sent to OpenAI GPT-3.5 which extracts:
   - School name
   - Job title (optional)
   - Company name (optional)

2. **Alumni Search**: The structured query is sent to CoreSignal's Employee API using Elasticsearch DSL

3. **Results Display**: Matching LinkedIn profiles are displayed with:
   - Full name
   - Current job title and company
   - Education background
   - Clickable LinkedIn profile URL

## Project Structure

```
.
├── App.js                    # Main app component with chat UI
├── services/
│   ├── openai.js            # OpenAI query parsing service
│   └── coresignal.js        # CoreSignal API search service
├── package.json             # Dependencies
└── README.md                # This file
```

## API Information

### CoreSignal Employee Search
- **Endpoint**: `/v2/employee_clean/search/es_dsl`
- **Rate Limit**: 18 requests/second (search endpoints)
- **Credits**: 1 credit per successful search request

### OpenAI
- **Model**: GPT-3.5-turbo
- **Purpose**: Parse natural language queries into structured search parameters

## Customization

### Modify Search Results Limit
In `services/coresignal.js`, change the `size` parameter:
```javascript
size: 20, // Number of results to return
```

### Adjust Query Parsing
In `services/openai.js`, modify the `systemPrompt` to change how queries are interpreted.

### Change UI Colors
In `App.js`, update the gradient colors:
```javascript
<LinearGradient colors={['#667eea', '#764ba2']} ...>
```

## Security Notes

⚠️ **Important**: 
- Never commit API keys to version control
- For production, use environment variables or a secure configuration service
- The current implementation stores keys in code files for simplicity

## Troubleshooting

### "No alumni found"
- Check spelling of school/company names
- Try broader job titles (e.g., "engineer" instead of "senior software engineer")
- Verify your CoreSignal API key has access to the employee search endpoint

### "API Error"
- Verify both API keys are correctly set
- Check your internet connection
- Ensure you have sufficient API credits

### Expo Web Issues
If the web version doesn't load:
```bash
npx expo start --web --clear
```

## License

MIT

## Support

For API support:
- OpenAI: https://platform.openai.com/docs
- CoreSignal: https://coresignal.com/contact-us
