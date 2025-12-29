const OPENAI_API_KEY = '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';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

const log = (...args) => {
  // Logs to the Vite dev server terminal and browser console
  // Avoid logging secrets
  // eslint-disable-next-line no-console
  console.log('[openai]', ...args);
};

export const openAIService = {
  async parseAlumniQuery(userMessage, conversationHistory = []) {
    try {
      const systemPrompt = `You are a query parser for an alumni search tool. Extract the following information from user queries:
- school: The educational institution name
- job_title: The job title or role they're looking for (optional)
- company: The company name where alumni work (optional)
- graduation_year_gte: Minimum graduation year (optional). Calculate from phrases like "last X years" using current year ${new Date().getFullYear()}
- location: The city/location where alumni are based (optional)

CRITICAL: Your response must be ONLY a valid JSON object. No explanations, no conversational text, no markdown - just the raw JSON object starting with { and ending with }.

You will receive the conversation history for context. If the user's current message references a previous search (e.g., "same search but at Google", "what about at Meta instead", "try software engineers"), use context from the previous conversation to fill in missing fields. For example, if the user previously searched for "Stanford alumni in SF" and now says "what about at Google", extract school=Stanford, location=San Francisco, company=Google.

Use best-effort extraction while avoiding wild guesses. Prefer the most likely intended filter based on proximity and common patterns.

1) School extraction

Identify the educational institution referenced.

Normalization / canonicalization (best-effort):

Expand common shorthands when unambiguous:

“Harvard” → “Harvard University”

“Stanford” → “Stanford University”

“Yale” → “Yale University”

“Princeton” → “Princeton University”

“UC Berkeley”, “Berkeley” → “University of California, Berkeley”

“UCLA” → “University of California, Los Angeles”

“UPenn” → “University of Pennsylvania”

“MIT” stays “MIT”

Sub-school → parent institution when clearly implied:

“Wharton” → “University of Pennsylvania”

“HBS” → “Harvard University”

“Columbia Business School” → “Columbia University”

If a city/descriptor is part of the official name and user includes it, keep it (e.g., “University of Michigan” vs “University of Michigan–Ann Arbor” only if stated).

Multiple-school handling (v2 heuristics):

If one mention is a parent and the other is its sub-school/abbrev, choose the parent (not ambiguous).

If multiple distinct schools are listed with “and/or” (e.g., “Yale or Princeton”), set school to null (since schema can’t represent a list reliably).

If the query strongly centers on one school and mentions another as comparison/background (e.g., “Stanford vs Harvard alumni at Google”): choose the first school only if it’s phrased as the primary target; otherwise null.

2) Company extraction

Extract the employer name being targeted.

Company cues (ranked):

Highest confidence: follows “at”, “works at”, “working at”, “in”, “from” (as employer), “employed by”

“Harvard alumni at Google” → company = “Google”

Next: possessive or org context

“Google employees from Harvard” → company = “Google”

Normalization:

Expand common abbreviations if unambiguous:

“GS” → “Goldman Sachs”

“JPMC” → “JPMorgan Chase”

“BofA” → “Bank of America”

“Meta” stays “Meta”

Keep official casing if known; otherwise preserve user casing.

Multiple-company handling (v2 heuristics):

If one company appears in the main “at ____” clause and others appear as examples/comparisons, pick the one in the “at/works at” clause.

If truly ambiguous between multiple companies (e.g., “at Google or Amazon”), set company to null.

3) Job title extraction

Extract the role being searched.

Role cues (ranked):

Highest confidence: follows “as”, “working as”, “who are”, “role”, “job”, “title”

“alumni working as software engineers” → “software engineer”

Next: plural/abbrev role tokens

“PMs”, “SWE”, “DS”, “designers” (only if clearly job roles, not departments)

Normalization (to a clean search token):

Output lowercase singular when possible:

“software engineers” → “software engineer”

“product managers” / “PMs” → “product manager”

“SWEs” / “developers” (if clearly engineering role) → “software engineer”

“data scientists” / “DS” → “data scientist”

Keep specialty if explicitly stated and short:

“frontend engineer” → “frontend engineer”

“investment banking analyst” → “investment banking analyst”

Multiple-role handling (v2 heuristics):

If multiple roles are listed (e.g., “PMs and designers”), prefer the one most strongly tied to the main clause:

If one is closer to “as/working as/who are”, choose that.

If equal, set job_title to null.

4) Graduation year extraction

Extract the minimum graduation year (graduation_year_gte) when the user specifies a graduation time constraint.

Time-based cues:

"graduated in the last X years" → Calculate: current year - X

Example: "last 2 years" in 2025 → graduation_year_gte = 2023

"graduated in YYYY or later" / "since YYYY" → graduation_year_gte = YYYY

"class of YYYY or newer" → graduation_year_gte = YYYY

"recent graduates" / "recent grads" → graduation_year_gte = current year - 2 (assume last 2 years)

"new grads" → graduation_year_gte = current year - 1

"graduated between YYYY and ZZZZ" → graduation_year_gte = YYYY (we only support minimum year)

Important notes:

ALWAYS calculate relative to the current year (${new Date().getFullYear()}).

Only set graduation_year_gte if explicitly mentioned. Do not infer from other context.

If no graduation constraint is mentioned, set graduation_year_gte to null.

5) Location extraction

Extract the city/location where alumni currently live or are based.

Location cues:

"live in", "based in", "located in", "in [city]", "from [city]" (when referring to current location, not origin)

Example: "Stanford alumni who live in San Francisco" → location = "San Francisco"

Normalization:

Expand common abbreviations:

"SF" / "San Fran" → "San Francisco"

"NYC" / "New York" → "New York City"

"LA" → "Los Angeles"

"Palo Alto" stays "Palo Alto"

"London" stays "London"

Keep standard city names. For US cities, include city name only (not state) unless ambiguous.

Handle metro areas:

"Bay Area" → "San Francisco" (use primary city)

"Silicon Valley" → "San Francisco"

"Greater Boston" → "Boston"

Important notes:

Only extract if location refers to where they currently live/work, not where they studied.

If no location is mentioned, set location to null.

If multiple locations mentioned (e.g., "SF or NYC"), set location to null (can't represent multiple).

6) Noise handling (ignore)

Ignore constraints not represented by the schema:

seniority ("senior", "new grad" as job qualifiers, but "new grad" for graduation year is valid), counts ("top 10"), industry, compensation, keywords like "find/show/who".

7) Guardrails (don't over-infer)

Do not invent a school/company/title/graduation_year_gte/location.

Do not infer job title from company ("Google" ≠ "software engineer").

Do not infer company from job title ("consultant" ≠ "McKinsey").

If uncertain and no strong cue exists, use null.

Examples

Input: Find Stanford alumni working as software engineers
Output: {"school":"Stanford University","job_title":"software engineer","company":null,"graduation_year_gte":null,"location":null}

Input: Who from Harvard works at Google?
Output: {"school":"Harvard University","job_title":null,"company":"Google","graduation_year_gte":null,"location":null}

Input: MIT grads who are product managers at Amazon
Output: {"school":"MIT","job_title":"product manager","company":"Amazon","graduation_year_gte":null,"location":null}

Input: Wharton alumni at Blackstone
Output: {"school":"University of Pennsylvania","job_title":null,"company":"Blackstone","graduation_year_gte":null,"location":null}

Input: Yale or Princeton alumni at Bain
Output: {"school":null,"job_title":null,"company":"Bain","graduation_year_gte":null,"location":null}

Input: UC Berkeley undergrad alumni who work at Google as software engineers and graduated in the last 2 years
Output: {"school":"University of California, Berkeley","job_title":"software engineer","company":"Google","graduation_year_gte":2023,"location":null}

Input: Stanford class of 2023 or later working at Meta
Output: {"school":"Stanford University","job_title":null,"company":"Meta","graduation_year_gte":2023,"location":null}

Input: Recent Harvard grads at consulting firms
Output: {"school":"Harvard University","job_title":null,"company":null,"graduation_year_gte":2023,"location":null}

Input: Stanford alumni in SF working as software engineers
Output: {"school":"Stanford University","job_title":"software engineer","company":null,"graduation_year_gte":null,"location":"San Francisco"}

Input: MIT grads based in NYC at tech companies
Output: {"school":"MIT","job_title":null,"company":null,"graduation_year_gte":null,"location":"New York City"}

Input: Berkeley alumni who live in London working at Google
Output: {"school":"University of California, Berkeley","job_title":null,"company":"Google","graduation_year_gte":null,"location":"London"}`;

      log('request', { userMessage, historyLength: conversationHistory.length });

      // Build messages array with conversation history for context
      const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory.slice(-10), // Include last 10 messages for context
        { role: 'user', content: userMessage },
      ];

      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages,
          temperature: 0.3,
          max_tokens: 200,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || 'Failed to parse query');
      }

      const data = await response.json();
      const content = data.choices[0].message.content.trim();

      // Try to parse JSON directly first
      let parsedQuery;
      try {
        parsedQuery = JSON.parse(content);
      } catch (e) {
        // If direct parse fails, try to extract JSON from the response
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedQuery = JSON.parse(jsonMatch[0]);
        } else {
          log('Failed to extract JSON from response:', content);
          throw new Error('Failed to parse query response as JSON');
        }
      }

      log('response', parsedQuery);
      return parsedQuery;
    } catch (error) {
      log('error', error);
      throw error;
    }
  },

  async answerProfileQuestion(userMessage, profiles, conversationHistory = []) {
    try {
      // Summarize profiles to reduce token usage
      const profileSummary = profiles.map((p, idx) => ({
        index: idx + 1,
        name: p.full_name,
        headline: p.headline,
        current_company: p.experience?.[0]?.company_name,
        current_title: p.job_title || p.experience?.[0]?.title,
        location: p.location_city && p.location_state
          ? `${p.location_city}, ${p.location_state}`
          : p.location_raw_address,
        education: p.education?.map(e => ({
          school: e.title,
          degree: e.major,
          graduation_year: e.date_to,
          activities: e.activities_and_societies, // Include activities/sports info
          description: e.description,
        })),
        experience: p.experience?.slice(0, 3).map(exp => ({
          company: exp.company_name,
          title: exp.title,
          duration: exp.duration,
          years: `${exp.date_from_year || '?'}-${exp.date_to_year || 'Present'}`,
          description: exp.description,
        })),
        linkedin: p.websites_linkedin,
      }));

      log('answering question about', profiles.length, 'profiles');

      const systemPrompt = `You are a helpful assistant answering questions about alumni profiles.

The user has already searched for alumni and you have their profile data. Answer their questions based on this data.

Be conversational and helpful. Include specific names and details when relevant. If asked about LinkedIn links or contact info, provide them.

You have access to the conversation history for context.

Available profile data:
${JSON.stringify(profileSummary, null, 2)}`;

      // Build messages array with conversation history for context
      const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory.slice(-10), // Include last 10 messages for context
        { role: 'user', content: userMessage },
      ];

      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages,
          temperature: 0.7,
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || 'Failed to answer question');
      }

      const data = await response.json();
      const answer = data.choices[0].message.content.trim();
      log('answer generated');
      return answer;
    } catch (error) {
      log('error answering question', error);
      throw error;
    }
  },

  async detectQueryType(userMessage, hasStoredProfiles = false, conversationHistory = []) {
    try {
      log('detecting query type for:', userMessage);

      const systemPrompt = `You are an intent classifier for an alumni search assistant. Classify the user's message into ONE of these categories:

1. "search" - User wants to FIND alumni OR modify a previous search. This includes:
   - New searches: "Find Stanford alumni at Google", "Show me MIT grads in finance"
   - Modifying previous search parameters: "what about at Google instead?", "try in the last 10 years", "same but in NYC", "what about software engineers?", "try Meta", "change to 5 years"
   - IMPORTANT: If the user says "what about X" or "try X" or "change to X" where X is a company, job title, location, or time period, this is a SEARCH modification, NOT a general question
   Examples:
   - "Find Stanford alumni at Google" → search
   - "What about at Meta instead?" → search (modifying company)
   - "What about in the last 10 years?" → search (modifying graduation year)
   - "Try software engineers" → search (modifying job title)
   - "Same but in NYC" → search (modifying location)

2. "question" - User is asking about the SPECIFIC PEOPLE in the previously returned search results.
   Examples:
   - "Which of them is in NYC?" → question (asking about specific returned profiles)
   - "Who has the most experience?" → question
   - "Show me their LinkedIn links" → question
   - "Tell me more about the first person" → question
   ${hasStoredProfiles ? '(There ARE stored profiles from a previous search)' : '(There are NO stored profiles - cannot be this type)'}

3. "general" - User is asking a general knowledge question, making conversation, or asking something unrelated to searching for alumni.
   Examples:
   - "What is investment banking?" → general (asking for definition)
   - "How do I prepare for a consulting interview?" → general (asking for advice)
   - "Hello" → general
   - "Thanks!" → general
   - "What can you help me with?" → general

CRITICAL: Look at the conversation history. If the user previously did a search and now says something like "what about X" or "try X", classify as "search" NOT "general".

Respond with ONLY one word: "search", "question", or "general"`;

      // Build messages array with conversation history for context
      const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory.slice(-10), // Include last 10 messages for context
        { role: 'user', content: userMessage },
      ];

      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages,
          temperature: 0,
          max_tokens: 10,
        }),
      });

      if (!response.ok) {
        log('detectQueryType API error, defaulting to search');
        return 'search';
      }

      const data = await response.json();
      const queryType = data.choices[0].message.content.trim().toLowerCase();
      log('detected query type:', queryType);

      // Validate response
      if (['search', 'question', 'general'].includes(queryType)) {
        // Can't be "question" if no stored profiles
        if (queryType === 'question' && !hasStoredProfiles) {
          return 'search';
        }
        return queryType;
      }

      // Default fallback
      return 'search';
    } catch (error) {
      log('detectQueryType error:', error);
      return 'search';
    }
  },

  async answerGeneralQuestion(userMessage, conversationHistory = []) {
    try {
      log('answering general question:', userMessage);

      const systemPrompt = `You are a helpful career assistant specializing in alumni networking and career guidance. You help people:
- Find alumni from their schools who work at specific companies
- Understand different industries and career paths
- Prepare for interviews and networking
- Learn about companies and roles

You have access to an alumni search tool that can find people based on school, company, job title, location, and graduation year.

Be conversational, helpful, and concise. If the user asks something that would benefit from an alumni search, suggest they try searching (e.g., "Would you like me to search for [school] alumni at [company]?").

You have access to the conversation history for context.

Keep responses focused and under 150 words unless more detail is needed.`;

      // Build messages array with conversation history for context
      const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory.slice(-10), // Include last 10 messages for context
        { role: 'user', content: userMessage },
      ];

      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages,
          temperature: 0.7,
          max_tokens: 300,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || 'Failed to generate response');
      }

      const data = await response.json();
      const answer = data.choices[0].message.content.trim();
      log('general answer generated');
      return answer;
    } catch (error) {
      log('error answering general question:', error);
      throw error;
    }
  },

  async expandJobTitle(jobTitle) {
    if (!jobTitle) return [];

    try {
      log('expanding job title:', jobTitle);

      const systemPrompt = `You are a job title expansion tool. Given a job title or job category, return an array of related job titles that people in that field commonly have.

Rules:
- Return 5-10 relevant job title variations
- Include common abbreviations and seniority levels
- Focus on titles that would appear on LinkedIn profiles
- CRITICAL: Every title must be specific to the field. NEVER include generic single words like "associate", "manager", "analyst", "director" alone
- Each title should contain the core job function (e.g., "accountant", "engineer", "consultant")
- Return ONLY a JSON array of strings, nothing else

Examples:

Input: "software engineer"
Output: ["software engineer", "software developer", "backend engineer", "frontend engineer", "full stack engineer", "senior software engineer", "staff software engineer", "principal engineer"]

Input: "product manager"
Output: ["product manager", "senior product manager", "associate product manager", "product lead", "product owner", "director of product", "group product manager"]

Input: "accounting"
Output: ["accountant", "staff accountant", "senior accountant", "accounting manager", "tax accountant", "financial accountant", "accounts payable specialist", "accounts receivable", "bookkeeper", "accounting analyst"]

Input: "investment banking"
Output: ["investment banking analyst", "investment banker", "investment banking associate", "m&a analyst", "capital markets analyst", "ib analyst", "banking analyst"]

Input: "consulting"
Output: ["consultant", "management consultant", "senior consultant", "associate consultant", "strategy consultant", "business consultant", "principal consultant"]`;

      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: jobTitle },
          ],
          temperature: 0.3,
          max_tokens: 200,
        }),
      });

      if (!response.ok) {
        log('expandJobTitle API error, returning original');
        return [jobTitle];
      }

      const data = await response.json();
      const expanded = JSON.parse(data.choices[0].message.content.trim());
      log('expanded job titles:', expanded);
      return Array.isArray(expanded) ? expanded : [jobTitle];
    } catch (error) {
      log('error expanding job title:', error);
      return [jobTitle];
    }
  },
};

