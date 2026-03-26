import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import AssignmentIcon from '@mui/icons-material/Assignment';
import GroupIcon from '@mui/icons-material/Group';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const MOCK_METRICS = {
  projects: 8,
  projectsNew: 2,
  tests: 247,
  testsPercent: 15,
  team: 12,
  teamActive: true,
  success: 92,
  successPercent: 5,
  owner: 5,
  collaborator: 3,
};

const MOCK_ACTIVITY = [
  'Sarah added 3 tests',
  'Mike invited you to CRM System',
  '2 tests running',
];

export default function Dashboard() {
  return (
    <Box sx={{ bgcolor: '#f4f6fa', minHeight: '100vh', py: 4 }}>
      <Box maxWidth="lg" mx="auto">
        <Typography variant="h4" fontWeight={700} mb={2} color="primary.main">Dashboard</Typography>
        <Typography variant="h6" color="text.secondary" mb={4}>
          Welcome back, John! You’re collaborating on 5 active projects with 12 team members.
        </Typography>
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={2} mb={1}>
                  <Avatar sx={{ bgcolor: 'primary.main' }}><AssignmentIcon /></Avatar>
                  <Typography variant="h5" fontWeight={700}>{MOCK_METRICS.projects}</Typography>
                  <Chip label={`+${MOCK_METRICS.projectsNew} new`} color="success" size="small" />
                </Stack>
                <Typography variant="subtitle2" color="text.secondary">TOTAL PROJECTS</Typography>
                <Typography variant="body2" color="text.secondary">{MOCK_METRICS.owner} owner · {MOCK_METRICS.collaborator} collaborator</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={2} mb={1}>
                  <Avatar sx={{ bgcolor: 'secondary.main' }}><TrendingUpIcon /></Avatar>
                  <Typography variant="h5" fontWeight={700}>{MOCK_METRICS.tests}</Typography>
                  <Chip label={`+${MOCK_METRICS.testsPercent}%`} color="info" size="small" />
                </Stack>
                <Typography variant="subtitle2" color="text.secondary">TOTAL TESTS</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={2} mb={1}>
                  <Avatar sx={{ bgcolor: 'success.main' }}><CheckCircleIcon /></Avatar>
                  <Typography variant="h5" fontWeight={700}>{MOCK_METRICS.success}%</Typography>
                  <Chip label={`+${MOCK_METRICS.successPercent}%`} color="success" size="small" />
                </Stack>
                <Typography variant="subtitle2" color="text.secondary">SUCCESS RATE</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={2} mb={1}>
                  <Avatar sx={{ bgcolor: 'warning.main' }}><GroupIcon /></Avatar>
                  <Typography variant="h5" fontWeight={700}>{MOCK_METRICS.team}</Typography>
                  {MOCK_METRICS.teamActive && <Chip label="Active" color="primary" size="small" />}
                </Stack>
                <Typography variant="subtitle2" color="text.secondary">TEAM MEMBERS</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        <Box>
          <Typography variant="h6" fontWeight={600} mb={2} color="primary.main">Recent Activity</Typography>
          <Card elevation={1} sx={{ borderRadius: 3 }}>
            <CardContent>
              <List>
                {MOCK_ACTIVITY.map((activity, idx) => (
                  <ListItem key={idx}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'info.light' }}><PersonAddIcon /></Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={activity} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
