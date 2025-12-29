const CORESIGNAL_API_KEY = import.meta.env.VITE_CORESIGNAL_API_KEY || 'YOUR_CORESIGNAL_API_KEY_HERE';
const CORESIGNAL_BASE_URL = '/coresignal'; // proxied by Vite dev server -> https://api.coresignal.com/cdapi

const log = (...args) => {
  // eslint-disable-next-line no-console
  console.log('[coresignal]', ...args);
};

export const coresignalService = {
  async searchAlumni({ school, job_title, job_titles, company, graduation_year_gte, location }) {
    try {
      log('===== NEW SEARCH REQUEST =====');
      log('Query parameters:', { school, job_title, company, graduation_year_gte, location });
      log('=====================================\n');
      
      const mustClauses = [];

      // Helper to strip common school suffixes for better matching
      const stripSchoolSuffix = (name) => {
        if (!name) return name;
        return name
          .replace(/\s+(university|college|institute|school|academy)$/i, '')
          .trim();
      };

      // Search for school in education (nested query)
      if (school) {
        const shortSchoolName = stripSchoolSuffix(school);
        log('school name transformed', `"${school}" -> "${shortSchoolName}"`);
        
        const educationMust = [
          {
            match_phrase: {
              'education.title': shortSchoolName.toLowerCase(),
            },
          },
        ];

        // Require bachelor's degree indicators (positive filter)
        const educationShould = [
          { wildcard: { 'education.major': '*bachelor*' } },
          { wildcard: { 'education.major': '*b.a.*' } },
          { wildcard: { 'education.major': '*b.s.*' } },
          { wildcard: { 'education.major': '*ba in*' } },
          { wildcard: { 'education.major': '*bs in*' } },
          { wildcard: { 'education.major': '*b.e.*' } },
          { wildcard: { 'education.major': '*undergraduate*' } },
        ];

        // Exclude graduate programs, certifications, and single courses
        const educationMustNot = [
          // Exclude certifications
          { wildcard: { 'education.major': '*just one class*' } },
          { wildcard: { 'education.major': '*certificate*' } },
          { wildcard: { 'education.major': '*certification*' } },
          { wildcard: { 'education.major': '*single course*' } },
          { wildcard: { 'education.major': '*online course*' } },

          // Exclude graduate programs - check major field
          { wildcard: { 'education.major': '*mba*' } },
          { wildcard: { 'education.major': '*master*' } },
          { wildcard: { 'education.major': '*m.s.*' } },
          { wildcard: { 'education.major': '*m.a.*' } },
          { wildcard: { 'education.major': '*ms in*' } },
          { wildcard: { 'education.major': '*ma in*' } },
          { wildcard: { 'education.major': '*phd*' } },
          { wildcard: { 'education.major': '*ph.d.*' } },
          { wildcard: { 'education.major': '*doctorate*' } },
          { wildcard: { 'education.major': '*doctoral*' } },
          { wildcard: { 'education.major': '*graduate*' } },
          { wildcard: { 'education.major': '*jd*' } },
          { wildcard: { 'education.major': '*j.d.*' } },
          { wildcard: { 'education.major': '*md*' } },
          { wildcard: { 'education.major': '*m.d.*' } },
        ];

        // Add graduation year filter if provided
        if (graduation_year_gte) {
          educationMust.push({
            range: {
              'education.date_to': {
                gte: graduation_year_gte,
              },
            },
          });
        }

        mustClauses.push({
          nested: {
            path: 'education',
            query: {
              bool: {
                must: educationMust,
                should: educationShould,
                minimum_should_match: 1, // Require at least one bachelor's indicator
                must_not: educationMustNot,
              },
            },
          },
        });
      }

      // Search for company and/or job title in experience (nested query)
      // Use job_titles array if provided, otherwise fall back to single job_title
      const effectiveJobTitles = job_titles && job_titles.length > 0 ? job_titles : (job_title ? [job_title] : []);

      if (company || effectiveJobTitles.length > 0) {
        const experienceMust = [];
        const experienceShould = [];

        if (company) {
          experienceMust.push({
            match_phrase: {
              'experience.company_name': company.toLowerCase(),
            },
          });
        }

        // Use should clause with OR logic for multiple job titles
        // Use match_phrase to require the exact phrase, not just token overlap
        if (effectiveJobTitles.length > 0) {
          effectiveJobTitles.forEach(title => {
            experienceShould.push({
              match_phrase: {
                'experience.title': title.toLowerCase(),
              },
            });
          });
        }

        // Only match current positions (date_to is null)
        experienceMust.push({
          bool: {
            must_not: {
              exists: {
                field: 'experience.date_to',
              },
            },
          },
        });

        const experienceQuery = {
          must: experienceMust,
        };

        // Add should clauses with minimum_should_match if we have job titles
        if (experienceShould.length > 0) {
          experienceQuery.should = experienceShould;
          experienceQuery.minimum_should_match = 1;
        }

        mustClauses.push({
          nested: {
            path: 'experience',
            query: {
              bool: experienceQuery,
            },
          },
        });
      }

      // Filter by location (city) if provided
      if (location) {
        mustClauses.push({
          match_phrase: {
            location_city: location.toLowerCase(),
          },
        });
      }

      const esQuery = {
        query: {
          bool: {
            must: mustClauses,
          },
        },
      };

      const url = `${CORESIGNAL_BASE_URL}/v2/employee_clean/search/es_dsl`;
      const headers = {
        'Content-Type': 'application/json',
        'apikey': CORESIGNAL_API_KEY,
      };

      log('request url', url);
      log('request headers (redacted)', { ...headers, apikey: '***' });
      log('request payload (full)', JSON.stringify(esQuery, null, 2));

      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(esQuery),
      });

      log('response status', response.status);

      if (!response.ok) {
        const text = await response.text().catch(() => '');
        let parsed;
        try {
          parsed = JSON.parse(text);
        } catch (e) {
          parsed = text;
        }
        log('error response body (full)', JSON.stringify(parsed, null, 2));
        const errorMsg = parsed?.detail?.[0]?.msg || parsed?.message || `API returned ${response.status}`;
        throw new Error(errorMsg);
      }

      const searchData = await response.json();
      log('search returned', searchData?.length || 0, 'employee IDs');

      // Search returns array of IDs - now collect full profiles
      const employeeIds = Array.isArray(searchData) ? searchData.slice(0, 5) : []; // Limit to 5
      
      if (employeeIds.length === 0) {
        return { total: 0, results: [] };
      }

      log('collecting profiles for', employeeIds.length, 'employees');

      // Collect full profiles (parallel requests)
      const collectPromises = employeeIds.map(async (id) => {
        try {
          const collectUrl = `${CORESIGNAL_BASE_URL}/v2/employee_clean/collect/${id}`;
          const collectResponse = await fetch(collectUrl, {
            headers: { apikey: CORESIGNAL_API_KEY },
          });
          
          if (collectResponse.ok) {
            return await collectResponse.json();
          }
          return null;
        } catch (err) {
          log('collect error for', id, err.message);
          return null;
        }
      });

      const profiles = (await Promise.all(collectPromises)).filter(Boolean);
      log('collected', profiles.length, 'profiles');
      
      // Log full profile data for auditing
      log('\n\n===== FULL PROFILE DATA FROM CORESIGNAL =====');
      log(`⚠️  Logging ${profiles.length} full profiles - this will be verbose!`);
      profiles.forEach((profile, idx) => {
        log(`\n--- Profile ${idx + 1}: ${profile.full_name} ---`);
        log('RAW PROFILE:', JSON.stringify(profile, null, 2));
      });
      log('\n===== END FULL PROFILE DATA =====\n');

      // Map to display format
      log('\n\n===== TRANSFORMING PROFILES FOR DISPLAY =====');
      const results = profiles.map((profile, idx) => {
        // Find the education entry that matches the searched school
        let matchedEducation = profile.education?.[0]?.title || 'N/A';
        log(`\n--- Transforming Profile ${idx + 1}: ${profile.full_name} ---`);
        log('All education entries:', JSON.stringify(profile.education, null, 2));
        
        if (school && profile.education) {
          const shortSchoolName = stripSchoolSuffix(school).toLowerCase();
          log(`Looking for school match: "${shortSchoolName}"`);
          
          const matchedEntry = profile.education.find(edu => 
            edu.title?.toLowerCase().includes(shortSchoolName)
          );
          
          if (matchedEntry) {
            matchedEducation = matchedEntry.title;
            log(`✓ Found matching education:`, matchedEntry.title);
          } else {
            log(`✗ No match found, using first entry:`, profile.education?.[0]?.title);
          }
        }

        // Find current job (experience entry with no end date)
        const currentJob = profile.experience?.find(exp => exp.date_to === null);

        // Build location string from city and state
        const locationParts = [profile.location_city, profile.location_state].filter(Boolean);
        const locationStr = locationParts.length > 0 ? locationParts.join(', ') : null;

        const transformed = {
          id: profile.id,
          name: profile.full_name,
          profileUrl: profile.websites_linkedin,
          currentTitle: currentJob?.title || profile.job_title || 'N/A',
          education: matchedEducation,
          company: currentJob?.company_name || profile.experience?.[0]?.company_name || 'N/A',
          location: locationStr,
        };

        log('Transformed result:', JSON.stringify(transformed, null, 2));

        return transformed;
      });
      log('\n===== END TRANSFORMATION =====\n');

      const returnData = {
        total: searchData.length,
        results,
        fullProfiles: profiles, // Store complete profile data for natural language queries
      };
      
      log('\n\n===== FINAL RETURN DATA =====');
      log('Total results:', returnData.total);
      log('Display results count:', returnData.results.length);
      log('Display results:', JSON.stringify(returnData.results, null, 2));
      log('Full profiles stored:', returnData.fullProfiles.length, 'profiles');
      log('===== END RETURN DATA =====\n\n');
      
      return returnData;
    } catch (error) {
      log('error', error);
      throw error;
    }
  },
};

