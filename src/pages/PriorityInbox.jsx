import React from 'react';
import {
  Container, Typography, Box, Button,
  CircularProgress, Divider, Paper
} from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import RefreshIcon from '@mui/icons-material/Refresh';
import StarIcon from '@mui/icons-material/Star';
import NotificationCard from '../components/NotificationCard';
import { Log } from '../middleware/logger';

const PriorityInbox = ({
  priorityNotifications,
  loading,
  error,
  hasFetched,
  isDemoMode,
  readIds,
  markAsRead,
  markAsUnread,
  loadNotifications,
}) => {
  return (
    <Container maxWidth="md" sx={{ pt: 4, pb: 6 }}>

      {/* PAGE HEADER */}
      <Box display="flex" justifyContent="space-between" alignItems="flex-end" mb={1}>
        <Box display="flex" alignItems="center" gap={1.5}>
          <EmojiEventsIcon sx={{ color: '#e65100', fontSize: 30 }} />
          <Box>
            <Typography variant="h4" fontWeight={700} color="#1a1a2e">
              Priority Inbox
            </Typography>
            {hasFetched && (
              <Typography variant="body2" color="text.secondary" mt={0.5}>
                Top {priorityNotifications.length} ranked notifications
                {isDemoMode
                  ? <span style={{ color: '#9e9e9e', marginLeft: 6 }}>· Demo mode</span>
                  : <span style={{ color: '#43a047', marginLeft: 6 }}>· Live data</span>}
              </Typography>
            )}
          </Box>
        </Box>
        <Button
          variant="outlined"
          startIcon={loading ? <CircularProgress size={14} /> : <RefreshIcon sx={{ fontSize: 18 }} />}
          onClick={() => {
            Log('info', 'page', 'Refresh triggered from Priority Inbox');
            loadNotifications();
          }}
          disabled={loading}
          sx={{
            textTransform: 'none',
            borderRadius: '8px',
            px: 2.5,
            fontWeight: 600,
            borderColor: '#1a237e',
            color: '#1a237e',
            '&:hover': { borderColor: '#283593', backgroundColor: '#f0f2ff' },
          }}
        >
          {loading ? 'Loading...' : hasFetched ? 'Refresh' : 'Load Notifications'}
        </Button>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* Score formula — small, understated, informational */}
      {hasFetched && (
        <Paper
          elevation={0}
          sx={{
            p: 1.5, mb: 3,
            backgroundColor: '#fffbf0',
            border: '1px solid #f0e0b0',
            borderRadius: '8px',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            <strong>Score = type_weight + recency_bonus</strong>
            &emsp;Placement = 3 &nbsp;·&nbsp; Event = 2 &nbsp;·&nbsp; Result = 1
            &emsp;+ recency (0–1). Higher score = ranked first.
          </Typography>
        </Paper>
      )}

      {/* INITIAL EMPTY STATE */}
      {!hasFetched && !loading && (
        <Box
          sx={{
            textAlign: 'center', py: 12,
            backgroundColor: '#fff',
            borderRadius: '12px',
            border: '1px dashed #d0d0d0',
          }}
        >
          <StarIcon sx={{ fontSize: 56, color: '#ffe082', mb: 2, display: 'block', mx: 'auto' }} />
          <Typography variant="h6" color="text.secondary" fontWeight={600}>
            Priority inbox is empty
          </Typography>
          <Typography variant="body2" color="text.disabled" mt={1}>
            Click "Load Notifications" to see priority rankings
          </Typography>
        </Box>
      )}

      {loading && (
        <Box display="flex" justifyContent="center" py={10}>
          <CircularProgress sx={{ color: '#1a237e' }} />
        </Box>
      )}

      {/* PRIORITY CARDS */}
      {!loading && hasFetched && (
        <>
          {priorityNotifications.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography color="text.secondary">No notifications available.</Typography>
            </Box>
          ) : (
            priorityNotifications.map((notif, index) => {
              const id = notif.id || notif._id;
              return (
                <NotificationCard
                  key={id || index}
                  notification={notif}
                  isRead={readIds.has(id)}
                  onMarkRead={() => markAsRead(id)}
                  onMarkUnread={() => markAsUnread(id)}
                  rank={index + 1}
                />
              );
            })
          )}
        </>
      )}
    </Container>
  );
};

export default PriorityInbox;
