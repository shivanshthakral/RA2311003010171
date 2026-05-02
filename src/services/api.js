import axios from 'axios';
import { Log } from '../middleware/logger';
import { ensureAuthenticated, clearToken } from './authService';
import { DEMO_NOTIFICATIONS } from '../utils/demoData';

// In dev: uses /api proxy (Vite). In prod: uses real URL from .env
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/evaluation-service';

/**
 * Fetches notifications from the real API.
 * If auth fails or API is unreachable → falls back to demo data.
 *
 * Returns: { data: Array, isDemoMode: boolean }
 */
export const fetchNotifications = async () => {
  Log('info', 'api', `GET ${BASE_URL}/notifications — attempting real API`);

  // --- Try real API ---
  try {
    const token = await ensureAuthenticated();

    const response = await axios.get(`${BASE_URL}/notifications`, {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 12000,
    });

    const raw = response.data;
    let notifArray = [];

    if (Array.isArray(raw)) {
      notifArray = raw;
    } else if (raw?.data && Array.isArray(raw.data)) {
      notifArray = raw.data;
    } else if (raw?.notifications && Array.isArray(raw.notifications)) {
      notifArray = raw.notifications;
    }

    if (notifArray.length === 0) {
      Log('warn', 'api', 'API returned 0 notifications — using demo data');
      return { data: DEMO_NOTIFICATIONS, isDemoMode: true };
    }

    Log('info', 'api', `Real API success — ${notifArray.length} notifications received`);
    console.log('[api.js] First item:', notifArray[0]); // debug log kept intentionally
    return { data: notifArray, isDemoMode: false };

  } catch (err) {
    // --- Fallback to Demo Mode ---
    const reason = err.response
      ? `Status ${err.response.status}: ${err.response.data?.message || err.response.statusText}`
      : err.message;

    Log('warn', 'api', `API call failed (${reason}) → switching to Demo Mode`);
    Log('warn', 'middleware', 'Using demo data due to API failure');

    return { data: DEMO_NOTIFICATIONS, isDemoMode: true };
  }
};
