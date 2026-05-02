import axios from 'axios';

const LOGGING_API_URL = (import.meta.env.VITE_API_BASE_URL || '/api/evaluation-service') + '/logs';

// Valid packages from requirements
const VALID_PACKAGES = ['api', 'component', 'hook', 'page', 'state', 'style', 'auth', 'config', 'middleware', 'utils'];

// In-memory log store so the Debug Panel UI can display recent logs
// Not persisted across refresh - that's fine for a demo
let inMemoryLogs = [];
let logListeners = [];

// Allows the Debug Panel component to subscribe to new log entries
export const subscribeToLogs = (callback) => {
  logListeners.push(callback);
  // Return unsubscribe function
  return () => {
    logListeners = logListeners.filter(l => l !== callback);
  };
};

export const getStoredLogs = () => [...inMemoryLogs];

/**
 * Main reusable Log function
 * @param {string} level - debug | info | warn | error | fatal
 * @param {string} pkg   - one of the valid packages
 * @param {string} message
 */
export const Log = (level, pkg, message) => {
  // Validate package — just warn in console, don't crash
  if (!VALID_PACKAGES.includes(pkg)) {
    console.warn(`[Logger] Unknown package: "${pkg}"`);
  }

  const logEntry = {
    id: Date.now() + Math.random(), // quick unique key
    stack: 'frontend',
    level,
    package: pkg,
    message,
    timestamp: new Date().toISOString(),
  };

  // Store in memory for the Debug Panel
  inMemoryLogs = [logEntry, ...inMemoryLogs].slice(0, 50); // keep max 50 logs

  // Notify all subscribers (e.g. the DebugPanel component)
  logListeners.forEach(cb => cb(inMemoryLogs));

  // Also log to browser console so the evaluator can see it there too
  const prefix = `[${level.toUpperCase()}][${pkg}]`;
  if (level === 'error' || level === 'fatal') {
    console.error(prefix, message);
  } else if (level === 'warn') {
    console.warn(prefix, message);
  } else {
    console.log(prefix, message);
  }

  // Fire-and-forget POST to the logging API — not blocking anything
  const payload = { stack: 'frontend', level, package: pkg, message };
  axios.post(LOGGING_API_URL, payload).catch(() => {
    // silently swallow — logging failures shouldn't break the app
    // uncomment line below if you want to debug the logger itself:
    // console.log("Could not reach logging API");
  });
};
