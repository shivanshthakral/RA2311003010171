import { Log } from '../middleware/logger';

// Type weights — Placement is highest priority, Result is lowest
// Decided to keep these here rather than in a config file for readability
const TYPE_WEIGHTS = {
  Placement: 3,
  Event: 2,
  Result: 1,
};

/**
 * Assigns a priority score to each notification and returns sorted top N.
 *
 * Score = type_weight + recency_score
 *
 * Recency score is a normalized value (0 to 1) based on position
 * after sorting by timestamp. Newest notifications get a score close to 1.
 * This way type weight (1,2,3) dominates, but recency breaks ties.
 *
 * @param {Array} notifications - raw list from API
 * @param {number} topN - how many to return (default 10)
 */
export const getPriorityNotifications = (notifications, topN = 10) => {
  Log('info', 'utils', `Running priority sort on ${notifications.length} notifications`);

  if (!notifications || notifications.length === 0) {
    Log('warn', 'utils', 'getPriorityNotifications called with empty list');
    return [];
  }

  try {
    // Step 1: sort by date ascending to assign recency index
    const sortedByDate = [...notifications].sort(
      (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
    );

    // Step 2: score each notification
    const scored = sortedByDate.map((notif, index) => {
      const typeWeight = TYPE_WEIGHTS[notif.type] ?? 0;
      // Normalize index so recency is always between 0 and 1
      // not the best normalization but works fine here
      const recencyScore = sortedByDate.length > 1
        ? index / (sortedByDate.length - 1)
        : 1;
      const priorityScore = typeWeight + recencyScore;

      return { ...notif, priorityScore: parseFloat(priorityScore.toFixed(3)) };
    });

    // Step 3: sort descending by priority score
    scored.sort((a, b) => b.priorityScore - a.priorityScore);

    Log('debug', 'utils', `Priority sort done. Top score: ${scored[0]?.priorityScore}, type: ${scored[0]?.type}`);

    return scored.slice(0, topN);

  } catch (err) {
    Log('error', 'utils', `Priority sort failed: ${err.message}`);
    return [];
  }
};

/**
 * Just applies type_weight + normalized recency to a single notification.
 * Used in the All Notifications view to show score on each card.
 */
export const scoreAllNotifications = (notifications) => {
  if (!notifications || notifications.length === 0) return [];

  const sortedByDate = [...notifications].sort(
    (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
  );

  return sortedByDate.map((notif, index) => {
    const typeWeight = TYPE_WEIGHTS[notif.type] ?? 0;
    const recencyScore = sortedByDate.length > 1
      ? index / (sortedByDate.length - 1)
      : 1;
    const priorityScore = parseFloat((typeWeight + recencyScore).toFixed(3));
    return { ...notif, priorityScore };
  });
};
