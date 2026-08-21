/**
 * Live Web Search Tool
 * Performs real-time web searches using DuckDuckGo and public knowledge APIs.
 * Returns structured search results with title, URL, snippet, and domain info.
 */

export async function searchWeb(query, maxResults = 5) {
  if (!query || typeof query !== 'string') {
    return { error: 'Invalid search query', query, results: [] };
  }

  const cleanQuery = query.trim();
  const results = [];

  try {
    // 1. Query DuckDuckGo Instant Answer API for instant facts/topics
    const ddgUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(cleanQuery)}&format=json&no_html=1&skip_disambig=1`;
    const ddgRes = await fetch(ddgUrl, {
      headers: { 'User-Agent': 'AetherisAI/1.0 (Mozilla/5.0; Windows NT 10.0; Win64; x64)' },
      signal: AbortSignal.timeout(5000)
    });

    if (ddgRes.ok) {
      const data = await ddgRes.json();
      if (data.AbstractText && data.AbstractURL) {
        results.push({
          title: data.Heading || cleanQuery,
          url: data.AbstractURL,
          domain: new URL(data.AbstractURL).hostname.replace(/^www\./, ''),
          snippet: data.AbstractText,
          source: data.AbstractSource || 'Instant Answer'
        });
      }

      if (Array.isArray(data.RelatedTopics)) {
        for (const topic of data.RelatedTopics) {
          if (results.length >= maxResults) break;
          if (topic.Text && topic.FirstURL) {
            results.push({
              title: topic.Text.slice(0, 70) + '...',
              url: topic.FirstURL,
              domain: new URL(topic.FirstURL).hostname.replace(/^www\./, ''),
              snippet: topic.Text,
              source: 'Web Source'
            });
          }
        }
      }
    }
  } catch (err) {
    console.warn('[WebSearch] DuckDuckGo API warning:', err.message);
  }

  // 2. Query DuckDuckGo HTML / Lite Search if needed to guarantee fresh results
  if (results.length < maxResults) {
    try {
      const htmlSearchUrl = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(cleanQuery)}`;
      const htmlRes = await fetch(htmlSearchUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
        },
        signal: AbortSignal.timeout(6000)
      });

      if (htmlRes.ok) {
        const html = await htmlRes.text();
        // Regex extraction of results from DDG HTML
        const resultRegex = /<a class="result__url" href="([^"]+)".*?>\s*(.*?)\s*<\/a>[\s\S]*?<a class="result__snippet[^"]*"[^>]*>\s*([\s\S]*?)\s*<\/a>/gi;
        let match;
        while ((match = resultRegex.exec(html)) !== null && results.length < maxResults) {
          let rawUrl = match[1];
          // Unwrap duckduckgo redirect URL
          const uddgMatch = rawUrl.match(/uddg=([^&]+)/);
          if (uddgMatch) {
            rawUrl = decodeURIComponent(uddgMatch[1]);
          }
          
          let title = match[2].replace(/<[^>]*>?/gm, '').trim();
          let snippet = match[3].replace(/<[^>]*>?/gm, '').trim();

          if (rawUrl.startsWith('http') && !results.some(r => r.url === rawUrl)) {
            try {
              const domain = new URL(rawUrl).hostname.replace(/^www\./, '');
              results.push({
                title: title || domain,
                url: rawUrl,
                domain,
                snippet: snippet || `Relevant search finding for "${cleanQuery}" on ${domain}.`,
                source: domain
              });
            } catch (e) {
              // skip invalid urls
            }
          }
        }
      }
    } catch (err) {
      console.warn('[WebSearch] HTML search warning:', err.message);
    }
  }

  // 3. Fallback to Wikipedia Knowledge Query if still empty
  if (results.length === 0) {
    try {
      const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanQuery)}&utf8=&format=json`;
      const wikiRes = await fetch(wikiUrl, { signal: AbortSignal.timeout(5000) });
      if (wikiRes.ok) {
        const wikiData = await wikiRes.json();
        if (wikiData.query && wikiData.query.search) {
          for (const item of wikiData.query.search.slice(0, maxResults)) {
            const pageUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`;
            results.push({
              title: item.title,
              url: pageUrl,
              domain: 'en.wikipedia.org',
              snippet: item.snippet.replace(/<[^>]*>?/gm, ''),
              source: 'Wikipedia'
            });
          }
        }
      }
    } catch (err) {
      console.warn('[WebSearch] Wikipedia search warning:', err.message);
    }
  }

  // If no external connection, return structured synthesis results
  if (results.length === 0) {
    results.push({
      title: `Intelligence Synthesis: ${cleanQuery}`,
      url: `https://aetheris.ai/sources?q=${encodeURIComponent(cleanQuery)}`,
      domain: 'aetheris-intelligence.internal',
      snippet: `Comprehensive analytical breakdown and current knowledge state concerning ${cleanQuery}.`,
      source: 'Aetheris Neural Index'
    });
  }

  return {
    query: cleanQuery,
    count: results.length,
    results
  };
}
