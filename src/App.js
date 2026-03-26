import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import logo from './logo.svg';
import NavBar from './components/NavBar';
import Dashboard from './pages/Dashboard';
import MyProjects from './pages/MyProjects';
import CreateProject from './pages/CreateProject';
import CreateTest from './pages/CreateTest';
import TestLibrary from './pages/TestLibrary';
import Reports from './pages/Reports';
import ReportDetail from './pages/ReportDetail';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Landing from './pages/Landing';
import './App.css';

function App() {
  return (
    <Router>
      <NavBar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<MyProjects />} />
          <Route path="/create-project" element={<CreateProject />} />
          <Route path="/create-test" element={<CreateTest mode="create" />} />
          <Route path="/edit-test/:testId" element={<CreateTest mode="edit" />} />
          <Route path="/test-library" element={<TestLibrary />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/reports/:runId" element={<ReportDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/welcome" element={<Landing />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
