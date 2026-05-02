import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Button, Divider, Collapse, Chip
} from '@mui/material';
import BugReportIcon from '@mui/icons-material/BugReport';
import { Log, subscribeToLogs, getStoredLogs } from '../middleware/logger';

const LEVEL_COLORS = {
  debug: '#546e7a',
  info:  '#1976d2',
  warn:  '#f57c00',
  error: '#d32f2f',
  fatal: '#880e4f',
};

const DebugPanel = () => {
  const [open, setOpen] = useState(false);
  const [logs, setLogs] = useState(getStoredLogs());

  useEffect(() => {
    const unsub = subscribeToLogs((updated) => setLogs([...updated]));
    return unsub;
  }, []);

  const handleTestLog = () => {
    const levels = ['debug', 'info', 'warn', 'error'];
    const level = levels[Math.floor(Math.random() * levels.length)];
    Log(level, 'middleware', `Test log — triggered at ${new Date().toLocaleTimeString()}`);
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 16,
        right: 16,
        width: open ? 320 : 'auto',
        zIndex: 1300,
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.28)',
      }}
    >
      {/* TOGGLE BAR */}
      <Box
        onClick={() => setOpen(p => !p)}
        sx={{
          backgroundColor: '#1e1e1e',
          px: 2, py: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <Box display="flex" alignItems="center" gap={1}>
          <BugReportIcon sx={{ color: '#80cbc4', fontSize: 16 }} />
          <Typography sx={{ color: '#eceff1', fontSize: '0.78rem', fontWeight: 600, fontFamily: 'monospace' }}>
            Debug Logs
          </Typography>
          <Box
            sx={{
              backgroundColor: '#37474f',
              color: '#80cbc4',
              borderRadius: '10px',
              px: 0.8,
              fontSize: '0.65rem',
              fontFamily: 'monospace',
              fontWeight: 700,
            }}
          >
            {logs.length}
          </Box>
        </Box>
        <Typography sx={{ color: '#546e7a', fontSize: '0.65rem', fontFamily: 'monospace' }}>
          {open ? '▼' : '▲'}
        </Typography>
      </Box>

      {/* PANEL CONTENT */}
      <Collapse in={open}>
        <Box sx={{ backgroundColor: '#1e1e1e' }}>

          {/* Action buttons */}
          <Box display="flex" gap={1} px={1.5} pt={1.5} pb={1}>
            <Button
              size="small"
              onClick={handleTestLog}
              sx={{
                backgroundColor: '#00695c',
                color: '#fff',
                fontSize: '0.7rem',
                textTransform: 'none',
                borderRadius: '6px',
                px: 1.5,
                py: 0.4,
                fontWeight: 600,
                '&:hover': { backgroundColor: '#00796b' },
              }}
            >
              Test Logging
            </Button>
            <Button
              size="small"
              onClick={() => setLogs([])}
              sx={{
                color: '#546e7a',
                fontSize: '0.7rem',
                textTransform: 'none',
                borderRadius: '6px',
                px: 1.5,
                py: 0.4,
                border: '1px solid #37474f',
              }}
            >
              Clear
            </Button>
          </Box>

          <Divider sx={{ borderColor: '#2e2e2e' }} />

          {/* Log entries */}
          <Box sx={{ maxHeight: 260, overflowY: 'auto', px: 1.5, py: 1 }}>
            {logs.length === 0 ? (
              <Typography sx={{ color: '#546e7a', fontSize: '0.72rem', fontFamily: 'monospace', py: 1 }}>
                No logs yet. Fetch data or click "Test Logging".
              </Typography>
            ) : (
              logs.map((entry) => (
                <Box key={entry.id} sx={{ mb: 1 }}>
                  <Box display="flex" alignItems="center" gap={0.75} flexWrap="wrap">
                    <Box
                      sx={{
                        backgroundColor: LEVEL_COLORS[entry.level] || '#555',
                        color: '#fff',
                        borderRadius: '4px',
                        px: 0.7,
                        fontSize: '0.6rem',
                        fontWeight: 700,
                        fontFamily: 'monospace',
                        lineHeight: '18px',
                      }}
                    >
                      {entry.level}
                    </Box>
                    <Typography sx={{ color: '#80cbc4', fontSize: '0.65rem', fontFamily: 'monospace' }}>
                      [{entry.package}]
                    </Typography>
                    <Typography sx={{ color: '#455a64', fontSize: '0.62rem', fontFamily: 'monospace' }}>
                      {new Date(entry.timestamp).toLocaleTimeString()}
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      color: '#b0bec5',
                      fontSize: '0.7rem',
                      fontFamily: 'monospace',
                      ml: 0.5,
                      mt: 0.3,
                      wordBreak: 'break-word',
                      lineHeight: 1.4,
                    }}
                  >
                    {entry.message}
                  </Typography>
                  <Divider sx={{ borderColor: '#252525', mt: 0.8 }} />
                </Box>
              ))
            )}
          </Box>
        </Box>
      </Collapse>
    </Box>
  );
};

export default DebugPanel;
