/**
 * Main Application Component
 * Manages authentication state and navigation
 */

import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import JobDetail from './components/JobDetail';
import {
  isAuthenticated,
  clearAuthCredentials,
  getCurrentUsername,
} from './services/api';
import './App.css';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    // Check if user is already authenticated
    if (isAuthenticated()) {
      setAuthenticated(true);
    }
  }, []);

  const handleLoginSuccess = () => {
    setAuthenticated(true);
  };

  const handleLogout = () => {
    clearAuthCredentials();
    setAuthenticated(false);
    setSelectedJobId(null);
  };

  const handleJobCreated = (job) => {
    // Trigger refresh of job list
    setRefreshTrigger((prev) => prev + 1);
    // Auto-select the newly created job
    setSelectedJobId(job.job_id);
  };

  const handleSelectJob = (jobId) => {
    setSelectedJobId(jobId);
  };

  const handleBackToList = () => {
    setSelectedJobId(null);
    // Refresh job list when returning
    setRefreshTrigger((prev) => prev + 1);
  };

  if (!authenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Video Quality Analysis</h1>
          <div className="header-actions">
            <span className="username">👤 {getCurrentUsername()}</span>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {selectedJobId ? (
          <JobDetail jobId={selectedJobId} onBack={handleBackToList} />
        ) : (
          <>
            <JobForm onJobCreated={handleJobCreated} />
            <JobList
              onSelectJob={handleSelectJob}
              refreshTrigger={refreshTrigger}
            />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Video Quality Analysis POC - Built with React & FastAPI</p>
      </footer>
    </div>
  );
}

export default App;
