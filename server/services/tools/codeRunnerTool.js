import vm from 'vm';

/**
 * Code Execution Tool (Safe VM Sandbox)
 * Executes JavaScript/Node computations in an isolated V8 context with strict timeouts.
 */
export async function executeCode(code, timeoutMs = 2500) {
  if (!code || typeof code !== 'string') {
    return { success: false, error: 'No code provided for execution' };
  }

  const logs = [];
  const sandbox = {
    console: {
      log: (...args) => logs.push(args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')),
      error: (...args) => logs.push('[ERROR] ' + args.map(a => String(a)).join(' ')),
      warn: (...args) => logs.push('[WARN] ' + args.map(a => String(a)).join(' ')),
      info: (...args) => logs.push('[INFO] ' + args.map(a => String(a)).join(' '))
    },
    Math,
    Date,
    JSON,
    Array,
    Object,
    Number,
    String,
    Boolean,
    RegExp,
    parseInt,
    parseFloat,
    isNaN,
    isFinite
  };

  try {
    const context = vm.createContext(sandbox);
    const script = new vm.Script(code);
    const result = script.runInContext(context, { timeout: timeoutMs });

    return {
      success: true,
      result: result !== undefined ? (typeof result === 'object' ? JSON.stringify(result, null, 2) : String(result)) : null,
      logs: logs.length > 0 ? logs.join('\n') : null,
      executionTime: 'Completed within limits'
    };
  } catch (err) {
    return {
      success: false,
      error: err.message,
      logs: logs.length > 0 ? logs.join('\n') : null
    };
  }
}
