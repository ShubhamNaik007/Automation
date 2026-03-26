import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'My Projects', path: '/projects' },
  { label: 'Create Test', path: '/create-test' },
  { label: 'Test Library', path: '/test-library' },
  { label: 'Reports', path: '/reports' },
];

export default function NavBar() {
  const location = useLocation();
  return (
    <AppBar position="static" color="primary" elevation={2} sx={{ mb: 3, borderRadius: 2 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', px: { xs: 1, sm: 3 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="h6" fontWeight={700} color="inherit" sx={{ letterSpacing: 1 }}>
            ⚡ Katalyst
          </Typography>
        </Box>
        <Stack direction="row" spacing={2} sx={{ flexGrow: 1, justifyContent: 'center' }}>
          {navItems.map((item) => (
            <Button
              key={item.path}
              component={Link}
              to={item.path}
              color={location.pathname === item.path ? 'secondary' : 'inherit'}
              variant={location.pathname === item.path ? 'contained' : 'text'}
              sx={{ fontWeight: 600, borderRadius: 2, px: 2 }}
            >
              {item.label}
            </Button>
          ))}
        </Stack>
        <Stack direction="row" spacing={2} alignItems="center">
          <NotificationsNoneIcon sx={{ color: 'white', fontSize: 26 }} />
          <Typography variant="body1" fontWeight={500} color="inherit">John Doe</Typography>
          <Avatar sx={{ bgcolor: 'secondary.main', width: 36, height: 36, fontWeight: 700 }}>JD</Avatar>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
