import React from 'react';
import {
  Card, CardContent, Typography, Box, Chip, IconButton, Tooltip
} from '@mui/material';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import MarkEmailUnreadIcon from '@mui/icons-material/MarkEmailUnread';
import { Log } from '../middleware/logger';

// Human-readable relative timestamp
const timeAgo = (timestamp) => {
  const diffMs = Date.now() - new Date(timestamp).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min${mins > 1 ? 's' : ''} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs > 1 ? 's' : ''} ago`;
  return `${Math.floor(hrs / 24)} day${Math.floor(hrs / 24) > 1 ? 's' : ''} ago`;
};

const TYPE_CONFIG = {
  Placement: { chipColor: 'primary',   accent: '#1565c0' },
  Event:     { chipColor: 'secondary', accent: '#6a1b9a' },
  Result:    { chipColor: 'success',   accent: '#2e7d32' },
};

const NotificationCard = ({ notification, isRead, onMarkRead, onMarkUnread, rank }) => {
  const { id, type, message, timestamp, priorityScore } = notification;
  const config = TYPE_CONFIG[type] || { chipColor: 'default', accent: '#757575' };

  const handleToggle = () => {
    if (isRead) {
      Log('debug', 'component', `Unmarked as read: ${id}`);
      onMarkUnread(id);
    } else {
      Log('info', 'component', `Marked as read: ${id}`);
      onMarkRead(id);
    }
  };

  return (
    <Card
      elevation={0}
      sx={{
        mb: 2,
        borderRadius: '12px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
        border: '1px solid #ebebeb',
        backgroundColor: isRead ? '#fafafa' : '#ffffff',
        opacity: isRead ? 0.82 : 1,
        transition: 'all 0.2s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 6px 24px rgba(0,0,0,0.11)',
        },
      }}
    >
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>

        {/* TOP ROW: chip + rank + timestamp + action */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1.5}>
          <Box display="flex" alignItems="center" gap={1}>
            {rank && (
              <Box
                sx={{
                  width: 24, height: 24, borderRadius: '50%',
                  backgroundColor: '#e65100', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.65rem', fontWeight: 700, flexShrink: 0,
                }}
              >
                #{rank}
              </Box>
            )}
            <Chip
              label={type}
              color={config.chipColor}
              size="small"
              sx={{ fontWeight: 600, fontSize: '0.72rem', height: 24 }}
            />
            {isRead && (
              <Chip
                label="Read"
                size="small"
                sx={{ fontSize: '0.65rem', height: 20, color: '#9e9e9e', border: '1px solid #e0e0e0' }}
                variant="outlined"
              />
            )}
          </Box>

          <Box display="flex" alignItems="center" gap={0.5}>
            <Typography variant="caption" sx={{ color: '#9e9e9e', fontSize: '0.75rem' }}>
              {timeAgo(timestamp)}
            </Typography>
            <Tooltip title={isRead ? 'Mark as Unread' : 'Mark as Read'}>
              <IconButton size="small" onClick={handleToggle} sx={{ p: 0.5 }}>
                {isRead
                  ? <MarkEmailUnreadIcon sx={{ fontSize: 18, color: '#bdbdbd' }} />
                  : <MarkEmailReadIcon sx={{ fontSize: 18, color: config.accent }} />
                }
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* MIDDLE: message */}
        <Typography
          variant="body1"
          sx={{
            fontWeight: isRead ? 400 : 500,
            color: isRead ? '#757575' : '#1a1a2e',
            fontSize: '0.95rem',
            lineHeight: 1.55,
            mb: 1.5,
          }}
        >
          {message}
        </Typography>

        {/* BOTTOM ROW: score + exact date */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography
            variant="caption"
            sx={{ color: config.accent, fontWeight: 600, fontSize: '0.72rem' }}
          >
            Priority Score: {priorityScore ?? '—'}
          </Typography>
          <Typography variant="caption" sx={{ color: '#bdbdbd', fontSize: '0.68rem' }}>
            {new Date(timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          </Typography>
        </Box>

      </CardContent>
    </Card>
  );
};

export default NotificationCard;
