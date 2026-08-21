/**
 * Precision Calculator Tool
 * Evaluates mathematical equations, trigonometric functions, powers, and conversions.
 */

export function calculateMath(expression) {
  if (!expression || typeof expression !== 'string') {
    return { error: 'Invalid math expression' };
  }

  const clean = expression.trim();

  try {
    // Map common mathematical names to Math object
    let evaluatable = clean
      .replace(/\b(sqrt|sin|cos|tan|log|exp|abs|round|ceil|floor|pow|min|max)\b/gi, 'Math.$1')
      .replace(/\bpi\b/gi, 'Math.PI')
      .replace(/\be\b/gi, 'Math.E')
      .replace(/\^/g, '**');

    // Remove any double Math.Math. if user wrote Math.sqrt
    evaluatable = evaluatable.replace(/Math\.Math\./g, 'Math.');

    // Safe sanitized check
    const isSafe = /^[\s\d+\-*/().,%eEa-zA-Z_*]+$/.test(evaluatable);
    if (!isSafe || evaluatable.includes('process') || evaluatable.includes('require') || evaluatable.includes('import')) {
      throw new Error('Unsafe tokens detected in calculation');
    }

    // Run in strict Function sandbox
    const result = Function(`"use strict"; return (${evaluatable})`)();

    return {
      success: true,
      expression: clean,
      result: typeof result === 'number' ? Number(result.toFixed(6)) : result
    };
  } catch (err) {
    return {
      success: false,
      expression: clean,
      error: `Math syntax error: ${err.message}`
    };
  }
}
