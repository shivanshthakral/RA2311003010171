import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme, Box, Typography } from '@mui/material';
import Navbar from './components/Navbar';
import DebugPanel from './components/DebugPanel';
import Home from './pages/Home';
import PriorityInbox from './pages/PriorityInbox';
import { useNotifications } from './hooks/useNotifications';

const theme = createTheme({
  palette: {
    primary: { main: '#1a237e' },
    background: { default: '#f5f7fa' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica Neue", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
      },
    },
  },
});

function App() {
  const notifState = useNotifications();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f5f7fa' }}>
          <Navbar />

          <Box sx={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={<Home {...notifState} />} />
              <Route path="/priority" element={<PriorityInbox {...notifState} />} />
            </Routes>
          </Box>

          {/* Footer watermark */}
          <Box
            sx={{
              py: 2,
              mt: 4,
              textAlign: 'center',
              backgroundColor: '#f5f7fa',
              borderTop: '1px solid #e8eaf0',
            }}
          >
            <Typography variant="caption" sx={{ color: '#bdbdbd', fontWeight: 500, letterSpacing: 0.3 }}>
              Built by Shivansh Thakral &nbsp;·&nbsp; RA2311003010171 &nbsp;·&nbsp;
              <a
                href="https://ra2311003010171.netlify.app"
                target="_blank"
                rel="noreferrer"
                style={{ color: '#9e9e9e', textDecoration: 'none' }}
              >
                ra2311003010171.netlify.app
              </a>
            </Typography>
          </Box>
        </Box>

        <DebugPanel />
      </Router>
    </ThemeProvider>
  );
}

export default App;
