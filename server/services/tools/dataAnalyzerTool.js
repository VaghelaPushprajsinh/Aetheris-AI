/**
 * Data Analyzer & CSV/JSON Statistical Tool
 * Parses structured data and calculates metrics, distributions, and summary stats.
 */

export function analyzeData(rawData, format = 'auto') {
  if (!rawData) {
    return { error: 'No data provided to analyze' };
  }

  let parsed = [];
  let detectedFormat = format;

  // Auto-detect JSON or CSV
  if (format === 'auto' || format === 'json') {
    try {
      const json = typeof rawData === 'string' ? JSON.parse(rawData) : rawData;
      if (Array.isArray(json)) {
        parsed = json;
        detectedFormat = 'json';
      } else if (typeof json === 'object') {
        parsed = [json];
        detectedFormat = 'json_object';
      }
    } catch (e) {
      // not json, proceed to csv
    }
  }

  if (parsed.length === 0 && typeof rawData === 'string') {
    // Parse CSV
    const lines = rawData.trim().split(/\r?\n/).filter(l => l.trim().length > 0);
    if (lines.length > 1) {
      const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
        const row = {};
        headers.forEach((h, idx) => {
          const val = values[idx];
          const num = Number(val);
          row[h] = !isNaN(num) && val !== '' ? num : val;
        });
        parsed.push(row);
      }
      detectedFormat = 'csv';
    }
  }

  if (parsed.length === 0) {
    return { error: 'Unable to parse structured data. Expected CSV or JSON array.' };
  }

  // Calculate column stats
  const keys = Object.keys(parsed[0] || {});
  const columnStats = {};

  for (const key of keys) {
    const values = parsed.map(row => row[key]).filter(v => v !== undefined && v !== null);
    const numericValues = values.filter(v => typeof v === 'number');

    if (numericValues.length > values.length * 0.6) {
      // Numeric column
      const sum = numericValues.reduce((a, b) => a + b, 0);
      const mean = sum / numericValues.length;
      const min = Math.min(...numericValues);
      const max = Math.max(...numericValues);
      const sorted = [...numericValues].sort((a, b) => a - b);
      const median = sorted[Math.floor(sorted.length / 2)];

      columnStats[key] = {
        type: 'numeric',
        count: values.length,
        min,
        max,
        mean: Number(mean.toFixed(2)),
        median,
        sum: Number(sum.toFixed(2))
      };
    } else {
      // Categorical column
      const freq = {};
      values.forEach(v => { freq[v] = (freq[v] || 0) + 1; });
      const uniqueCount = Object.keys(freq).length;
      const topValues = Object.entries(freq)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([val, count]) => ({ val, count }));

      columnStats[key] = {
        type: 'categorical',
        count: values.length,
        uniqueCount,
        topValues
      };
    }
  }

  return {
    success: true,
    format: detectedFormat,
    rowCount: parsed.length,
    columnCount: keys.length,
    columns: keys,
    columnStats,
    sampleRows: parsed.slice(0, 3)
  };
}
