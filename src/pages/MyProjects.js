import React, { useEffect, useState } from 'react';
import { projectsApi } from '../services/projectsApi';
import ProjectCard from '../components/ProjectCard';
import { useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import AddIcon from '@mui/icons-material/Add';

const DEFAULT_PROJECTS = [
  {
    id: '1',
    name: 'E-commerce Platform',
    applicationUrl: 'https://shop.company.com',
    role: 'Owner',
    team: [
      { initials: 'JD' }, { initials: 'SK' }, { initials: 'AL' }, { initials: 'RS' }
    ],
    tests: 52,
    passRate: '95%',
    members: 5,
  },
  {
    id: '2',
    name: 'CRM System',
    applicationUrl: 'https://crm.company.com',
    role: 'Collaborator',
    team: [
      { initials: 'SJ' }, { initials: 'MJ' }, { initials: 'AK' }, { initials: 'AL' }
    ],
    tests: 38,
    passRate: '97%',
    members: 4,
  },
];

export default function MyProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    projectsApi.getAll()
      .then((data) => { if (mounted) { setProjects(data); setLoading(false); } })
      .catch(() => { if (mounted) { setProjects(DEFAULT_PROJECTS); setLoading(false); } });
    return () => { mounted = false; };
  }, []);

  return (
    <Box sx={{ bgcolor: '#f4f6fa', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <AppBar position="static" color="inherit" elevation={0} sx={{ mb: 4, borderRadius: 2 }}>
          <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h4" fontWeight={700} color="primary.main">
              My Projects
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              size="large"
              sx={{ borderRadius: 2, fontWeight: 600, boxShadow: 2 }}
              onClick={() => navigate('/create-project')}
            >
              Create Project
            </Button>
          </Toolbar>
        </AppBar>
        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="40vh">
            <Typography variant="h6" color="text.secondary">Loading...</Typography>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {projects.map((project) => (
              <Grid item xs={12} sm={6} md={4} key={project.id}>
                <ProjectCard project={project} onOpen={() => {}} onManage={() => {}} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}
