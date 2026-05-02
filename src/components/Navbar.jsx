import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import StarIcon from '@mui/icons-material/Star';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const navBtn = (to, label, icon) => {
    const active = location.pathname === to;
    return (
      <Button
        color="inherit"
        component={Link}
        to={to}
        startIcon={icon}
        sx={{
          backgroundColor: active ? 'rgba(255,255,255,0.14)' : 'transparent',
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: active ? 700 : 400,
          fontSize: '0.88rem',
          px: 1.8,
        }}
      >
        {label}
      </Button>
    );
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ backgroundColor: '#1a237e', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
    >
      <Toolbar sx={{ minHeight: 56 }}>
        <NotificationsIcon sx={{ mr: 1.5, fontSize: 20 }} />
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, fontSize: '1rem', letterSpacing: 0.2 }}>
          Campus Notifications
        </Typography>
        <Box display="flex" gap={0.5}>
          {navBtn('/', 'All Notifications', <NotificationsIcon sx={{ fontSize: 18 }} />)}
          {navBtn('/priority', 'Priority Inbox', <StarIcon sx={{ fontSize: 18 }} />)}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
