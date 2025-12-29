import React, { useEffect, useMemo, useState } from 'react';
import { openAIService } from './services/openai';
import { coresignalService } from './services/coresignal';

const botAvatar = 'https://ui-avatars.com/api/?name=AF&background=667eea&color=fff';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [storedProfiles, setStoredProfiles] = useState([]); // Store full profile data
  const [conversationHistory, setConversationHistory] = useState([]); // OpenAI message format

  useEffect(() => {
    const welcomeText = "Hello! I'm your Alumni Finder assistant. 🎓\n\nI can help you:\n1️⃣ **Search for alumni** - Tell me the school and optionally job title/company\n   Example: \"Find Stanford alumni working as software engineers at Google\"\n\n2️⃣ **Ask questions about results** - After a search, ask me anything about the profiles\n   Example: \"Who is based in San Francisco?\" or \"Which ones have a Master's degree?\"\n\nLet's start! What would you like to find?";
    setMessages([
      {
        id: 'welcome',
        from: 'bot',
        text: welcomeText,
      },
    ]);
    // Initialize conversation history with welcome message
    setConversationHistory([
      { role: 'assistant', content: welcomeText }
    ]);
  }, []);

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage = {
      id: crypto.randomUUID(),
      from: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Add user message to conversation history
    const updatedHistory = [...conversationHistory, { role: 'user', content: trimmed }];
    setConversationHistory(updatedHistory);

    // Helper to add bot response to history
    const addBotResponse = (text) => {
      setConversationHistory(prev => [...prev, { role: 'assistant', content: text }]);
    };

    try {
      // Detect if user is asking a question about existing results or searching for new people
      const queryType = await openAIService.detectQueryType(trimmed, storedProfiles.length > 0, updatedHistory);

      if (queryType === 'question' && storedProfiles.length > 0) {
        // Answer question about stored profiles
        const answer = await openAIService.answerProfileQuestion(trimmed, storedProfiles, updatedHistory);
        const botMessage = {
          id: crypto.randomUUID(),
          from: 'bot',
          text: answer,
        };
        setMessages((prev) => [...prev, botMessage]);
        addBotResponse(answer);
        return;
      }

      if (queryType === 'general') {
        // Handle general conversational questions without calling CoreSignal
        const answer = await openAIService.answerGeneralQuestion(trimmed, updatedHistory);
        const botMessage = {
          id: crypto.randomUUID(),
          from: 'bot',
          text: answer,
        };
        setMessages((prev) => [...prev, botMessage]);
        addBotResponse(answer);
        return;
      }

      // Otherwise, perform a new search
      const parsedQuery = await openAIService.parseAlumniQuery(trimmed, updatedHistory);

      if (!parsedQuery.school) {
        const clarificationText = 'I could not identify the school. Please mention the university or college name.\n\nExample: "Find MIT alumni who work at Apple"';
        const clarification = {
          id: crypto.randomUUID(),
          from: 'bot',
          text: clarificationText,
        };
        setMessages((prev) => [...prev, clarification]);
        addBotResponse(clarificationText);
        return;
      }

      // Expand job title into multiple variations for better matching
      let expandedJobTitles = [];
      if (parsedQuery.job_title) {
        expandedJobTitles = await openAIService.expandJobTitle(parsedQuery.job_title);
      }

      const searchResults = await coresignalService.searchAlumni({
        ...parsedQuery,
        job_titles: expandedJobTitles,
      });

      // Store full profiles for follow-up questions
      setStoredProfiles(searchResults.fullProfiles || []);

      let responseText = `Found ${searchResults.total} alumni`;
      if (parsedQuery.school) responseText += ` from ${parsedQuery.school}`;
      if (parsedQuery.graduation_year_gte) responseText += ` (graduated ${parsedQuery.graduation_year_gte}+)`;
      if (parsedQuery.job_title) responseText += ` working as ${parsedQuery.job_title}`;
      if (parsedQuery.company) responseText += ` at ${parsedQuery.company}`;
      responseText += ':\n\n';

      if (!searchResults.results.length) {
        responseText =
          'No alumni found matching your criteria. Try:\n• Different spelling\n• Broader job title\n• Different company';
      } else {
        searchResults.results.forEach((person, index) => {
          responseText += `${index + 1}. ${person.name}\n`;
          responseText += `   ${person.currentTitle} at ${person.company}\n`;
          if (person.location) {
            responseText += `   📍 ${person.location}\n`;
          }
          responseText += `   🎓 ${person.education}\n`;
          responseText += `   🔗 ${person.profileUrl}\n\n`;
        });
        responseText += '\n💡 You can now ask me questions about these profiles! Try:\n• "Who is based in San Francisco?"\n• "Which ones have a Master\'s degree?"\n• "Show me their LinkedIn links"';
      }

      const botMessage = {
        id: crypto.randomUUID(),
        from: 'bot',
        text: responseText,
      };
      setMessages((prev) => [...prev, botMessage]);
      addBotResponse(responseText);
    } catch (error) {
      const errorText = `Sorry, I encountered an error: ${error.message}\n\nCheck:\n• API keys are configured\n• Network connection\n• Query format`;
      const errorMessage = {
        id: crypto.randomUUID(),
        from: 'bot',
        text: errorText,
      };
      addBotResponse(errorText);
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const renderedMessages = useMemo(
    () =>
      messages.map((msg) => {
        const isUser = msg.from === 'user';
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        const parts = msg.text.split(urlRegex);

        return (
          <div key={msg.id} className={`message ${isUser ? 'user' : 'bot'}`}>
            {!isUser && <img src={botAvatar} alt="bot" className="avatar" />}
            <div className="bubble">
              {parts.map((part, index) =>
                urlRegex.test(part) ? (
                  <a key={index} href={part} target="_blank" rel="noopener noreferrer">
                    {part}
                  </a>
                ) : (
                  <span key={index}>{part}</span>
                ),
              )}
            </div>
          </div>
        );
      }),
    [messages],
  );

  return (
    <div className="app">
      <header className="header">
        <div>
          <div className="title">Alumni Finder</div>
          <div className="subtitle">Search alumni by school, role, and company</div>
        </div>
        {isTyping && <div className="typing">Alumni Finder is typing…</div>}
      </header>

      <main className="chat">{renderedMessages}</main>

      <form className="composer" onSubmit={handleSend}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend(e);
            }
          }}
          placeholder={storedProfiles.length > 0
            ? 'Ask about the results: "Who is in San Francisco?" or search for new people'
            : 'Search: "Find Stanford alumni working at Google as software engineers"'
          }
          rows={3}
        />
        <button type="submit" disabled={!input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}

