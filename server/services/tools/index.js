import { searchWeb } from './webSearchTool.js';
import { readWebPage } from './pageReaderTool.js';
import { executeCode } from './codeRunnerTool.js';
import { analyzeData } from './dataAnalyzerTool.js';
import { calculateMath } from './calculatorTool.js';
import { generateAIImage } from './imageGenTool.js';

export const TOOL_DEFINITIONS = [
  {
    name: 'web_search',
    description: 'Searches the live web for up-to-date facts, current events, documentation, and technical articles.',
    parameters: {
      query: { type: 'string', description: 'The search query', required: true },
      maxResults: { type: 'number', description: 'Maximum sources to return (default 5)' }
    }
  },
  {
    name: 'read_web_page',
    description: 'Extracts and reads full text and markdown content from any publicly accessible URL.',
    parameters: {
      url: { type: 'string', description: 'The full HTTP/HTTPS URL', required: true }
    }
  },
  {
    name: 'execute_code',
    description: 'Safely executes JavaScript code in a sandbox to compute algorithms, format strings, or verify logic.',
    parameters: {
      code: { type: 'string', description: 'JavaScript code snippet to execute', required: true }
    }
  },
  {
    name: 'analyze_data',
    description: 'Parses tabular CSV or JSON datasets, computing column statistics and distributions.',
    parameters: {
      data: { type: 'string', description: 'Raw CSV or JSON data string', required: true }
    }
  },
  {
    name: 'calculate_math',
    description: 'Evaluates complex arithmetic, percentages, powers, and scientific mathematical expressions.',
    parameters: {
      expression: { type: 'string', description: 'Mathematical expression (e.g. "sqrt(144) + 18.5 * 4")', required: true }
    }
  },
  {
    name: 'generate_image',
    description: 'Generates AI illustrations, photorealistic images, and concept designs from textual descriptions.',
    parameters: {
      prompt: { type: 'string', description: 'Visual description of the image to generate', required: true },
      style: { type: 'string', description: 'Style preset (photorealistic, cyberpunk, anime, render3d, minimalist, oil_painting)' },
      aspectRatio: { type: 'string', description: 'Aspect ratio (1:1, 16:9, 9:16, 4:3, 3:4)' }
    }
  }
];

export async function executeTool(toolName, args = {}, context = {}) {
  const startTime = Date.now();
  console.log(`[ToolDispatcher] Executing: ${toolName}`, args);

  try {
    let result;
    switch (toolName) {
      case 'web_search':
        result = await searchWeb(args.query, args.maxResults || 5);
        break;

      case 'read_web_page':
        result = await readWebPage(args.url);
        break;

      case 'execute_code':
        result = await executeCode(args.code, args.timeoutMs || 3000);
        break;

      case 'analyze_data':
        result = analyzeData(args.data, args.format || 'auto');
        break;

      case 'calculate_math':
        result = calculateMath(args.expression);
        break;

      case 'generate_image':
        result = await generateAIImage({
          prompt: args.prompt,
          style: args.style,
          aspectRatio: args.aspectRatio,
          apiKey: context.apiKey
        });
        break;

      default:
        throw new Error(`Tool "${toolName}" is not recognized.`);
    }

    const duration = Date.now() - startTime;
    return {
      tool: toolName,
      status: 'success',
      durationMs: duration,
      data: result
    };
  } catch (err) {
    const duration = Date.now() - startTime;
    console.error(`[ToolDispatcher] Error executing ${toolName}:`, err.message);
    return {
      tool: toolName,
      status: 'error',
      durationMs: duration,
      error: err.message
    };
  }
}
