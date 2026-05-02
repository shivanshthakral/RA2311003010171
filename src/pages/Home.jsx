import React from 'react';
import {
  Container, Typography, Box, Button, Chip,
  CircularProgress, Divider
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import InboxIcon from '@mui/icons-material/Inbox';
import NotificationCard from '../components/NotificationCard';
import { Log } from '../middleware/logger';

const FILTER_TYPES = ['All', 'Placement', 'Event', 'Result'];

const Home = ({
  paginatedNotifications,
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
}) => {
  const { data, totalCount, totalPages } = paginatedNotifications;

  return (
    <Container maxWidth="md" sx={{ pt: 4, pb: 6 }}>

      {/* PAGE HEADER */}
      <Box display="flex" justifyContent="space-between" alignItems="flex-end" mb={1}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="#1a1a2e">
            All Notifications
          </Typography>
          {hasFetched && (
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              {totalCount} notification{totalCount !== 1 ? 's' : ''}
              {typeFilter !== 'All' ? ` · ${typeFilter}` : ''}
              {isDemoMode
                ? <span style={{ color: '#9e9e9e', marginLeft: 6 }}>· Demo mode</span>
                : <span style={{ color: '#43a047', marginLeft: 6 }}>· Live data</span>}
            </Typography>
          )}
        </Box>
        <Button
          variant="contained"
          startIcon={loading
            ? <CircularProgress size={15} color="inherit" />
            : <RefreshIcon sx={{ fontSize: 18 }} />}
          onClick={() => {
            Log('info', 'page', 'Fetch button clicked on Home');
            loadNotifications();
          }}
          disabled={loading}
          sx={{
            backgroundColor: '#1a237e',
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: '8px',
            px: 2.5,
            boxShadow: 'none',
            '&:hover': { backgroundColor: '#283593', boxShadow: 'none' },
          }}
        >
          {loading ? 'Fetching...' : hasFetched ? 'Refresh' : 'Fetch Notifications'}
        </Button>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* FILTER CHIPS */}
      {hasFetched && (
        <Box display="flex" gap={1} mb={3} flexWrap="wrap">
          {FILTER_TYPES.map((type) => (
            <Chip
              key={type}
              label={type}
              clickable
              color={typeFilter === type ? 'primary' : 'default'}
              variant={typeFilter === type ? 'filled' : 'outlined'}
              onClick={() => handleFilterChange(type)}
              sx={{
                fontWeight: 600,
                fontSize: '0.8rem',
                borderRadius: '8px',
                px: 0.5,
              }}
            />
          ))}
        </Box>
      )}

      {/* INITIAL EMPTY STATE */}
      {!hasFetched && !loading && (
        <Box
          sx={{
            textAlign: 'center',
            py: 12,
            backgroundColor: '#fff',
            borderRadius: '12px',
            border: '1px dashed #d0d0d0',
          }}
        >
          <InboxIcon sx={{ fontSize: 56, color: '#d0d0d0', mb: 2, display: 'block', mx: 'auto' }} />
          <Typography variant="h6" color="text.secondary" fontWeight={600}>
            📭 No notifications available
          </Typography>
          <Typography variant="body2" color="text.disabled" mt={1}>
            Click "Fetch Notifications" to load updates
          </Typography>
        </Box>
      )}

      {/* LOADER */}
      {loading && (
        <Box display="flex" flexDirection="column" alignItems="center" py={10} gap={2}>
          <CircularProgress sx={{ color: '#1a237e' }} />
          <Typography variant="body2" color="text.secondary">Loading notifications...</Typography>
        </Box>
      )}

      {/* NOTIFICATION CARDS */}
      {!loading && hasFetched && (
        <>
          {data.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography color="text.secondary">
                No notifications match this filter.
              </Typography>
            </Box>
          ) : (
            data.map((notif) => {
              const key = notif.id || notif._id || notif.message;
              const id = notif.id || notif._id;
              return (
                <NotificationCard
                  key={key}
                  notification={notif}
                  isRead={readIds.has(id)}
                  onMarkRead={() => markAsRead(id)}
                  onMarkUnread={() => markAsUnread(id)}
                />
              );
            })
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <Box display="flex" justifyContent="center" alignItems="center" mt={4} gap={2}>
              <Button
                variant="outlined"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
                sx={{ textTransform: 'none', borderRadius: '8px', px: 2.5, fontWeight: 600 }}
              >
                ← Prev
              </Button>
              <Typography variant="body2" color="text.secondary" fontWeight={600}>
                Page {currentPage} of {totalPages}
              </Typography>
              <Button
                variant="outlined"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
                sx={{ textTransform: 'none', borderRadius: '8px', px: 2.5, fontWeight: 600 }}
              >
                Next →
              </Button>
            </Box>
          )}
        </>
      )}
    </Container>
  );
};

export default Home;
