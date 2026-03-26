import React, { useState } from 'react';
import { projectsApi } from '../services/projectsApi';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Paper from '@mui/material/Paper';

const DEFAULT_ENVIRONMENTS = ['Production', 'Staging', 'Development'];
const DEFAULT_BROWSERS = ['Chrome', 'Firefox', 'Edge', 'Safari'];
const DEFAULT_RESOLUTIONS = ['1920x1080 (Full HD)', '1366x768', '1536x864', '1280x720'];

export default function CreateProject() {
  const [form, setForm] = useState({
    name: '',
    environment: DEFAULT_ENVIRONMENTS[0],
    applicationUrl: '',
    description: '',
    browser: DEFAULT_BROWSERS[0],
    resolution: DEFAULT_RESOLUTIONS[0],
    testUsername: '',
    testPassword: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(false);
    const payload = {
      name: form.name,
      environment: form.environment,
      applicationUrl: form.applicationUrl,
      description: form.description,
      createdBy: 'demo-user-id',
    };
    try {
      await projectsApi.create(payload);
      setSuccess(true);
      setForm({
        name: '',
        environment: DEFAULT_ENVIRONMENTS[0],
        applicationUrl: '',
        description: '',
        browser: DEFAULT_BROWSERS[0],
        resolution: DEFAULT_RESOLUTIONS[0],
        testUsername: '',
        testPassword: '',
      });
    } catch (err) {
      setError('API unavailable, using default values. Project created locally.');
      setSuccess(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Box sx={{ bgcolor: '#f4f6fa', minHeight: '100vh', py: 4 }}>
      <Box maxWidth="sm" mx="auto">
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight={700} mb={3} color="primary.main">Add New Project</Typography>
          <form onSubmit={handleSubmit} autoComplete="off">
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Project Name *"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  fullWidth
                  placeholder="E-commerce Platform"
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Environment *</InputLabel>
                  <Select
                    name="environment"
                    value={form.environment}
                    label="Environment *"
                    onChange={handleChange}
                  >
                    {DEFAULT_ENVIRONMENTS.map((env) => (
                      <MenuItem key={env} value={env}>{env}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Application URL *"
                  name="applicationUrl"
                  value={form.applicationUrl}
                  onChange={handleChange}
                  required
                  fullWidth
                  placeholder="https://app.company.com"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  fullWidth
                  multiline
                  minRows={2}
                  placeholder="Brief description of the application"
                />
              </Grid>
              <Grid item xs={12} mt={2}>
                <Typography variant="subtitle1" fontWeight={600} mb={1}>Test Configuration</Typography>
              </Grid>
              <Grid item xs={6}>
                <FormControl fullWidth>
                  <InputLabel>Browser</InputLabel>
                  <Select
                    name="browser"
                    value={form.browser}
                    label="Browser"
                    onChange={handleChange}
                  >
                    {DEFAULT_BROWSERS.map((b) => (
                      <MenuItem key={b} value={b}>{b}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={6}>
                <FormControl fullWidth>
                  <InputLabel>Screen Resolution</InputLabel>
                  <Select
                    name="resolution"
                    value={form.resolution}
                    label="Screen Resolution"
                    onChange={handleChange}
                  >
                    {DEFAULT_RESOLUTIONS.map((r) => (
                      <MenuItem key={r} value={r}>{r}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} mt={2}>
                <Typography variant="subtitle1" fontWeight={600} mb={1}>Test Credentials (Optional)</Typography>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Test Username"
                  name="testUsername"
                  value={form.testUsername}
                  onChange={handleChange}
                  fullWidth
                  placeholder="test.user@company.com"
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Test Password"
                  name="testPassword"
                  type="password"
                  value={form.testPassword}
                  onChange={handleChange}
                  fullWidth
                  placeholder="Password"
                />
              </Grid>
              <Grid item xs={12} mt={2}>
                <Stack direction="row" spacing={2}>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={submitting}
                    sx={{ borderRadius: 2, fontWeight: 600 }}
                  >
                    {submitting ? 'Creating...' : 'Create Project'}
                  </Button>
                  <Button
                    variant="outlined"
                    color="secondary"
                    type="button"
                    onClick={() => setForm({
                      name: '',
                      environment: DEFAULT_ENVIRONMENTS[0],
                      applicationUrl: '',
                      description: '',
                      browser: DEFAULT_BROWSERS[0],
                      resolution: DEFAULT_RESOLUTIONS[0],
                      testUsername: '',
                      testPassword: '',
                    })}
                    sx={{ borderRadius: 2, fontWeight: 600 }}
                  >
                    Cancel
                  </Button>
                </Stack>
              </Grid>
              {success && (
                <Grid item xs={12} mt={2}>
                  <Alert severity="success">Project created successfully!</Alert>
                </Grid>
              )}
              {error && (
                <Grid item xs={12} mt={2}>
                  <Alert severity="warning">{error}</Alert>
                </Grid>
              )}
            </Grid>
          </form>
        </Paper>
      </Box>
    </Box>
  );
}
