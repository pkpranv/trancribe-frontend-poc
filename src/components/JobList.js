/**
 * Job List Component
 * Displays all analysis jobs with their status
 */

import React, { useState, useEffect } from 'react';
import { listJobs } from '../services/api';

const JobList = ({ onSelectJob, refreshTrigger }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const jobsList = await listJobs();
      setJobs(jobsList);
      setError('');
    } catch (err) {
      setError('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [refreshTrigger]);

  const getStatusBadge = (status) => {
    const badges = {
      pending: '⏳ Pending',
      processing: '⚙️ Processing',
      completed: '✅ Completed',
      failed: '❌ Failed',
    };
    return badges[status] || status;
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  if (loading) {
    return <div className="loading">Loading jobs...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={fetchJobs} className="btn-secondary">
          Retry
        </button>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="empty-state">
        <p>No jobs yet. Create your first analysis job above!</p>
      </div>
    );
  }

  return (
    <div className="job-list-container">
      <div className="job-list-header">
        <h2>Analysis Jobs ({jobs.length})</h2>
        <button onClick={fetchJobs} className="btn-secondary btn-small">
          Refresh
        </button>
      </div>

      <div className="job-list">
        {jobs.map((job) => (
          <div
            key={job.job_id}
            className="job-card"
            onClick={() => onSelectJob(job.job_id)}
          >
            <div className="job-card-header">
              <div className="job-id">Job #{job.job_id}</div>
              <span className={getStatusClass(job.status)}>
                {getStatusBadge(job.status)}
              </span>
            </div>

            <div className="job-card-body">
              <div className="job-url">
                <strong>Video:</strong>{' '}
                <span className="truncate">{job.video_url}</span>
              </div>

              {job.topics?.length > 0 && (
                <div className="job-topics">
                  <strong>Topics:</strong>{' '}
                  {job.topics.slice(0, 3).join(', ')}
                  {job.topics.length > 3 && ` +${job.topics.length - 3} more`}
                </div>
              )}

              <div className="job-date">
                <small>Created: {formatDate(job.created_at)}</small>
              </div>
            </div>

            <div className="job-card-footer">
              <span className="view-link">View Details →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobList;
