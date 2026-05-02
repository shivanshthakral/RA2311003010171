import { useState, useCallback } from 'react';
import { fetchNotifications } from '../services/api';
import { getPriorityNotifications, scoreAllNotifications } from '../utils/priority';
import { Log } from '../middleware/logger';

const PAGE_SIZE = 6;

export const useNotifications = () => {
  const [allNotifications, setAllNotifications] = useState([]);
  const [priorityNotifications, setPriorityNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasFetched, setHasFetched] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const [readIds, setReadIds] = useState(new Set());
  const [typeFilter, setTypeFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    Log('info', 'hook', 'loadNotifications triggered by user');

    try {
      // api.js now returns { data, isDemoMode } — never throws
      const { data: rawList, isDemoMode: demo } = await fetchNotifications();

      setIsDemoMode(demo);

      // Score all so every card shows a priority score
      const scoredList = scoreAllNotifications(rawList);
      setAllNotifications(scoredList);

      // Top 10 for priority inbox
      const topTen = getPriorityNotifications(rawList, 10);
      setPriorityNotifications(topTen);

      setHasFetched(true);
      setCurrentPage(1);
      setTypeFilter('All');

      Log(
        demo ? 'warn' : 'info',
        'hook',
        demo
          ? `Demo mode active — loaded ${rawList.length} demo notifications`
          : `Loaded ${rawList.length} real notifications from API`
      );

    } catch (err) {
      // This should almost never happen since api.js catches internally
      setError('Unexpected error loading notifications.');
      Log('error', 'hook', `Unexpected error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsRead = useCallback((id) => {
    Log('debug', 'state', `Marked as read: ${id}`);
    setReadIds(prev => new Set(prev).add(id));
  }, []);

  const markAsUnread = useCallback((id) => {
    Log('debug', 'state', `Marked as unread: ${id}`);
    setReadIds(prev => {
      const s = new Set(prev);
      s.delete(id);
      return s;
    });
  }, []);

  const handleFilterChange = useCallback((newFilter) => {
    Log('info', 'page', `Filter: ${newFilter}`);
    setTypeFilter(newFilter);
    setCurrentPage(1);
  }, []);

  const getFilteredAndPaginated = () => {
    const filtered = typeFilter === 'All'
      ? allNotifications
      : allNotifications.filter(n => n.type === typeFilter);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(currentPage, totalPages);
    const pageData = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    return { data: pageData, totalCount: filtered.length, totalPages, currentPage: safePage };
  };

  return {
    paginatedNotifications: getFilteredAndPaginated(),
    priorityNotifications,
    loading,
    error,
    hasFetched,
    isDemoMode,
    readIds,
    markAsRead,
    markAsUnread,
    typeFilter,
    handleFilterChange,
    currentPage,
    setCurrentPage,
    loadNotifications,
  };
};
