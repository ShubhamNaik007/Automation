import React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import GroupIcon from '@mui/icons-material/Group';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AssignmentIcon from '@mui/icons-material/Assignment';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';

export default function ProjectCard({ project, onOpen, onManage }) {
  const teamAvatars = (project.team || []).slice(0, 4);
  const extraMembers = (project.team && project.team.length > 4) ? project.team.length - 4 : 0;
  return (
    <Card elevation={3} sx={{ borderRadius: 3, minHeight: 340, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', p: 2 }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: 'primary.light', width: 48, height: 48, fontSize: 28 }}>
            {project.icon || project.name?.[0] || '📦'}
          </Avatar>
        }
        title={<Typography variant="h6" fontWeight={700}>{project.name}</Typography>}
        subheader={<Typography variant="body2" color="text.secondary">{project.applicationUrl}</Typography>}
        sx={{ pb: 1 }}
      />
      <CardContent sx={{ pt: 0 }}>
        <Stack direction="row" spacing={1} mb={2}>
          <Chip icon={<CheckCircleIcon color="success" />} label="Active" color="success" size="small" sx={{ fontWeight: 600 }} />
          <Chip label={project.role || 'Owner'} color="primary" size="small" sx={{ fontWeight: 600 }} />
        </Stack>
        <Stack direction="row" alignItems="center" spacing={1} mb={2}>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>Team:</Typography>
          <Stack direction="row" spacing={-0.7}>
            {teamAvatars.map((member, idx) => (
              <Avatar key={idx} sx={{ width: 28, height: 28, fontSize: 14, bgcolor: 'secondary.light', border: '2px solid #fff' }}>
                {member.avatar || member.initials || 'U'}
              </Avatar>
            ))}
            {extraMembers > 0 && (
              <Avatar sx={{ width: 28, height: 28, fontSize: 14, bgcolor: 'grey.300', color: 'text.primary', border: '2px solid #fff' }}>+{extraMembers}</Avatar>
            )}
          </Stack>
        </Stack>
        <Stack direction="row" spacing={2} justifyContent="space-between" mb={1}>
          <Box display="flex" alignItems="center" gap={0.5}>
            <AssignmentIcon color="primary" fontSize="small" />
            <Typography variant="body2" fontWeight={600}>{project.tests ?? 0} Tests</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            <CheckCircleIcon color="success" fontSize="small" />
            <Typography variant="body2" fontWeight={600}>{project.passRate ?? '0%'} Pass Rate</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            <GroupIcon color="action" fontSize="small" />
            <Typography variant="body2" fontWeight={600}>{project.members ?? 1} Members</Typography>
          </Box>
        </Stack>
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
        <Button
          variant="outlined"
          color="primary"
          startIcon={<OpenInNewIcon />}
          onClick={onOpen}
          sx={{ borderRadius: 2, fontWeight: 600 }}
        >
          Open
        </Button>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<ManageAccountsIcon />}
          onClick={onManage}
          sx={{ borderRadius: 2, fontWeight: 600 }}
        >
          Manage
        </Button>
      </CardActions>
    </Card>
  );
}
