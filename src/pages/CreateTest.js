import React, { useState, useEffect } from 'react';
import { projectsApi } from '../services/projectsApi';
import { aiTestsApi } from '../services/aiTestsApi';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemSecondaryAction from '@mui/material/ListItemSecondaryAction';
import AIGeneratedTest from '../components/AIGeneratedTest';
import { useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';

const DEFAULT_PROJECTS = [
  { id: '1', name: 'E-commerce Platform' },
  { id: '2', name: 'CRM System' },
];

export default function CreateTest({ mode = 'create' }) {
  const [manageOpen, setManageOpen] = useState(false);
  const { testId } = useParams();
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    testName: '',
    projectId: '',
    scenarios: [
      { scenarioName: '', steps: [''] }
    ],
  });
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(mode === 'edit');

  useEffect(() => {
    projectsApi.getAll()
      .then((data) => setProjects(data))
      .catch(() => setProjects(DEFAULT_PROJECTS));
  }, []);

  useEffect(() => {
    if (mode === 'edit' && testId) {
      setLoading(true);
      aiTestsApi.getById(testId)
        .then((data) => {
          setForm({
            testName: data.testName,
            projectId: data.projectId,
            scenarios: data.scenarios.map(s => ({
              scenarioName: s.scenarioName,
              steps: s.steps.map(st => st.stepDescription || st)
            }))
          });
          setGenerated({ generatedCode: data.generatedCode });
          setLoading(false);
        })
        .catch(() => {
          // fallback mock
          setForm({
            testName: 'User Login Flow',
            projectId: '1',
            scenarios: [
              { scenarioName: 'Login Valid User', steps: ['Go to login', 'Enter username', 'Enter password', 'Click login'] }
            ]
          });
          setGenerated({ generatedCode: '// Example test code' });
          setLoading(false);
        });
    }
  }, [mode, testId]);

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleScenarioNameChange(idx, value) {
    setForm((f) => {
      const scenarios = [...f.scenarios];
      scenarios[idx].scenarioName = value;
      return { ...f, scenarios };
    });
  }

  function handleStepChange(sIdx, stepIdx, value) {
    setForm((f) => {
      const scenarios = [...f.scenarios];
      scenarios[sIdx].steps[stepIdx] = value;
      return { ...f, scenarios };
    });
  }

  function addScenario() {
    setForm((f) => ({ ...f, scenarios: [...f.scenarios, { scenarioName: '', steps: [''] }] }));
  }

  function removeScenario(idx) {
    setForm((f) => ({ ...f, scenarios: f.scenarios.filter((_, i) => i !== idx) }));
  }

  function addStep(sIdx) {
    setForm((f) => {
      const scenarios = [...f.scenarios];
      scenarios[sIdx].steps.push('');
      return { ...f, scenarios };
    });
  }

  function removeStep(sIdx, stepIdx) {
    setForm((f) => {
      const scenarios = [...f.scenarios];
      scenarios[sIdx].steps = scenarios[sIdx].steps.filter((_, i) => i !== stepIdx);
      return { ...f, scenarios };
    });
  }

  async function handleGenerate(e) {
    e.preventDefault();
    setGenerating(true);
    setError(null);
    setGenerated(null);
    const payload = {
      projectId: form.projectId || projects[0]?.id || '1',
      testName: form.testName,
      createdBy: 'demo-user-id',
      scenarios: form.scenarios.map((s) => ({
        scenarioName: s.scenarioName,
        steps: s.steps.filter(Boolean),
      })),
    };
    try {
      const result = await aiTestsApi.generate(payload);
      setGenerated(result);
    } catch (err) {
      setError('API unavailable, showing default generated code.');
      setGenerated({
        generatedCode: '// Example test code',
        scenarios: payload.scenarios,
      });
    } finally {
      setGenerating(false);
    }
  }

  function handleClear() {
    setForm({ testName: '', projectId: '', scenarios: [{ scenarioName: '', steps: [''] }] });
    setGenerated(null);
    setError(null);
  }

  function handleSave() {
    // TODO: Implement save logic (call aiTestsApi.saveAndExecute or similar)
    alert('Save Test clicked!');
  }

  function handleRun() {
    // TODO: Implement run logic (call aiTestsApi.saveAndExecute or similar)
    alert('Run Now clicked!');
  }

  return (
    <Box sx={{
      bgcolor: 'linear-gradient(135deg, #f4f6fa 60%, #e0e7ff 100%)',
      minHeight: '100vh',
      py: 4,
      px: { xs: 1, sm: 2 },
    }}>
      <Box maxWidth="lg" mx="auto">
        <Paper elevation={4} sx={{
          p: { xs: 2, sm: 5 },
          borderRadius: 4,
          background: 'linear-gradient(135deg, #fff 80%, #f3f4f6 100%)',
          boxShadow: '0 8px 32px 0 rgba(60,72,100,0.12)',
        }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" mb={4}>
            <Typography variant="h4" fontWeight={800} color="primary.main" sx={{ letterSpacing: 1 }}>
              {mode === 'edit' ? 'Edit Test' : 'Create Test'}
            </Typography>
            <Button
              variant="outlined"
              color="secondary"
              startIcon={<ManageAccountsIcon />}
              onClick={() => setManageOpen(true)}
              sx={{ fontWeight: 700, borderRadius: 2, boxShadow: 1 }}
            >
              Manage Scenarios
            </Button>
          </Stack>
          <Divider sx={{ mb: 4 }} />
          {loading ? (
            <Typography variant="body1" color="text.secondary">Loading...</Typography>
          ) : (
            <Box>
              <Grid container spacing={5} alignItems="flex-start">
                <Grid item xs={12} md={6}>
                  <Box component="form" onSubmit={handleGenerate} autoComplete="off">
                    <Stack spacing={4}>
                      <TextField
                        label="Test Name *"
                        name="testName"
                        value={form.testName}
                        onChange={handleFormChange}
                        required
                        fullWidth
                        placeholder="User Authentication Test"
                        InputProps={{ sx: { fontWeight: 600, fontSize: 24, height: 64 } }}
                      />
                      <TextField
                        select
                        label="Project *"
                        name="projectId"
                        value={form.projectId}
                        onChange={handleFormChange}
                        required
                        fullWidth
                        InputProps={{ sx: { fontWeight: 600, fontSize: 20, height: 64 } }}
                      >
                        <MenuItem value="">Select Project</MenuItem>
                        {projects.map((p) => (
                          <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                        ))}
                      </TextField>
                    </Stack>
                    <Stack direction="row" spacing={2} mt={5}>
                      <Button
                        variant="contained"
                        color="primary"
                        type="submit"
                        disabled={generating}
                        sx={{ borderRadius: 2, fontWeight: 700, minWidth: 180, boxShadow: 2, fontSize: 18 }}
                      >
                        {generating ? 'Generating...' : 'Generate Test Code'}
                      </Button>
                      <Button
                        variant="outlined"
                        color="secondary"
                        type="button"
                        startIcon={<ClearAllIcon />}
                        onClick={handleClear}
                        sx={{ borderRadius: 2, fontWeight: 700, minWidth: 140, fontSize: 18 }}
                      >
                        Clear All
                      </Button>
                    </Stack>
                    {error && (
                      <Alert severity="warning" sx={{ mt: 2 }}>{error}</Alert>
                    )}
                  </Box>
                  {/* Upload Test Cases Section */}
                  <Box sx={{ my: 6, textAlign: 'center' }}>
                    <Divider sx={{ mb: 2 }}>OR</Divider>
                    <Paper
                      variant="outlined"
                      sx={{
                        border: '2px dashed #a5b4fc',
                        bgcolor: '#f8fafc',
                        p: 4,
                        borderRadius: 3,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        boxShadow: 0,
                      }}
                    >
                      <Box sx={{ fontSize: 60, mb: 1 }}>📁</Box>
                      <Typography variant="h6" fontWeight={700} color="primary.main" mb={1}>
                        Upload Test Cases
                      </Typography>
                      <Typography variant="body2" color="text.secondary" mb={2}>
                        Drag & drop or click to upload Excel (.xlsx) or CSV files
                      </Typography>
                      <Button
                        variant="contained"
                        component="label"
                        sx={{
                          background: 'linear-gradient(90deg, #7b5cff 0%, #5df6ff 100%)',
                          color: '#fff',
                          fontWeight: 700,
                          fontSize: 18,
                          px: 4,
                          py: 1.5,
                          borderRadius: 2,
                          mb: 1,
                          boxShadow: 2,
                          '&:hover': { background: '#7b5cff' },
                        }}
                      >
                        <span role="img" aria-label="upload">📤</span> Choose File
                        <input type="file" accept=".csv,.xlsx" hidden />
                      </Button>
                      <Typography variant="caption" color="text.secondary">
                        Supported: .xlsx, .csv (Max 10MB)
                      </Typography>
                    </Paper>
                  </Box>
                </Grid>
              </Grid>
              {/* Scenarios Section: Full width, large cards */}
              <Box mt={6}>
                <Typography variant="h4" fontWeight={800} mb={4} color="primary.main" sx={{ letterSpacing: 1 }}>
                  Scenarios
                </Typography>
                <Stack spacing={5}>
                  {form.scenarios.map((scenario, sIdx) => (
                    <Paper key={sIdx} variant="outlined" sx={{
                      p: 5,
                      borderRadius: 4,
                      bgcolor: '#f9fafb',
                      boxShadow: '0 4px 24px 0 rgba(60,72,100,0.10)',
                      border: '2.5px solid #7b5cff',
                      maxWidth: 900,
                      mx: 'auto',
                    }}>
                      <Stack direction="row" alignItems="center" spacing={3} mb={3}>
                        <Typography variant="h3" fontWeight={900} color="secondary.main">{sIdx + 1}.</Typography>
                        <TextField
                          value={scenario.scenarioName}
                          onChange={(e) => handleScenarioNameChange(sIdx, e.target.value)}
                          placeholder="Scenario Name"
                          required
                          size="medium"
                          sx={{ flex: 1, fontWeight: 900 }}
                          InputProps={{ sx: { fontWeight: 900, fontSize: 32, height: 72 } }}
                        />
                        {form.scenarios.length > 1 && (
                          <IconButton color="error" onClick={() => removeScenario(sIdx)} sx={{ ml: 2 }}><DeleteIcon fontSize="large" /></IconButton>
                        )}
                      </Stack>
                      <Stack spacing={3}>
                        {scenario.steps.map((step, stepIdx) => (
                          <Stack direction="row" alignItems="center" spacing={2} key={stepIdx}>
                            <Typography variant="h5" color="text.secondary" fontWeight={800}>{stepIdx + 1}</Typography>
                            <TextField
                              value={step}
                              onChange={(e) => handleStepChange(sIdx, stepIdx, e.target.value)}
                              placeholder={`Step ${stepIdx + 1}`}
                              required
                              size="medium"
                              sx={{ flex: 1 }}
                              InputProps={{ sx: { fontWeight: 700, fontSize: 26, height: 60 } }}
                            />
                            {scenario.steps.length > 1 && (
                              <IconButton color="error" onClick={() => removeStep(sIdx, stepIdx)}><DeleteIcon fontSize="large" /></IconButton>
                            )}
                          </Stack>
                        ))}
                        <Button
                          type="button"
                          startIcon={<AddIcon />}
                          onClick={() => addStep(sIdx)}
                          size="large"
                          sx={{ mt: 2, alignSelf: 'flex-start', fontWeight: 800, fontSize: 20 }}
                        >
                          Add Step
                        </Button>
                      </Stack>
                    </Paper>
                  ))}
                  <Button
                    type="button"
                    startIcon={<AddIcon />}
                    onClick={addScenario}
                    variant="outlined"
                    color="primary"
                    sx={{ borderRadius: 3, fontWeight: 900, alignSelf: 'center', fontSize: 24, px: 6, py: 2 }}
                  >
                    Add Scenario
                  </Button>
                </Stack>
              </Box>
            </Box>
          )}
          {generated && (
            <Box mt={4}>
              <AIGeneratedTest generated={generated} onSave={handleSave} onRun={handleRun} />
            </Box>
          )}
        </Paper>
      </Box>
      {/* Manage Scenarios Drawer */}
      <Drawer
        anchor="right"
        open={manageOpen}
        onClose={() => setManageOpen(false)}
        PaperProps={{ sx: { width: 400, p: 3, bgcolor: '#f8fafc' } }}
      >
        <Box sx={{ p: 3 }}>
          <Typography variant="h5" fontWeight={800} color="primary.main" mb={2}>
            Manage Scenarios
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <List>
            {form.scenarios.map((scenario, idx) => (
              <ListItem key={idx}>
                <ListItemText
                  primary={<Typography fontWeight={700}>{scenario.scenarioName || `Scenario ${idx + 1}`}</Typography>}
                  secondary={`${scenario.steps.length} step${scenario.steps.length !== 1 ? 's' : ''}`}
                />
                <ListItemSecondaryAction>
                  <IconButton edge="end" color="error" onClick={() => removeScenario(idx)}>
                    <DeleteIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={addScenario}
            sx={{ mt: 3, borderRadius: 2, fontWeight: 700 }}
            fullWidth
          >
            Add Scenario
          </Button>
        </Box>
      </Drawer>
    </Box>
  );
}
