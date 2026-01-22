/**
 * Job Detail Component
 * Shows detailed information and results for a specific job
 */

import React, { useState, useEffect, useCallback } from 'react';
import { getJob } from '../services/api';

const JobDetail = ({ jobId, onBack }) => {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchJob = useCallback(async () => {
    try {
      const jobData = await getJob(jobId);
      setJob(jobData);
      setError('');

      // Stop auto-refresh if job is completed or failed
      if (jobData.status === 'completed' || jobData.status === 'failed') {
        setAutoRefresh(false);
      }
    } catch (err) {
      setError('Failed to load job details');
      setAutoRefresh(false);
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    fetchJob();
  }, [fetchJob]);

  // Auto-refresh for pending/processing jobs
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      fetchJob();
    }, 3000); // Refresh every 3 seconds

    return () => clearInterval(interval);
  }, [autoRefresh, fetchJob]);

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

  if (loading) {
    return (
      <div className="job-detail-container">
        <button onClick={onBack} className="btn-back">
          ← Back to List
        </button>
        <div className="loading">Loading job details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="job-detail-container">
        <button onClick={onBack} className="btn-back">
          ← Back to List
        </button>
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button onClick={fetchJob} className="btn-secondary">
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="job-detail-container">
      <button onClick={onBack} className="btn-back">
        ← Back to List
      </button>

      <div className="job-detail-header">
        <h2>Job #{job.job_id}</h2>
        <span className={getStatusClass(job.status)}>
          {getStatusBadge(job.status)}
        </span>
      </div>

      <div className="job-detail-section">
        <h3>Video Information</h3>
        <div className="info-item">
          <strong>URL:</strong>
          <a href={job.video_url} target="_blank" rel="noopener noreferrer">
            {job.video_url}
          </a>
        </div>
        <div className="info-item">
          <strong>Created:</strong> {new Date(job.created_at).toLocaleString()}
        </div>
        <div className="info-item">
          <strong>Updated:</strong> {new Date(job.updated_at).toLocaleString()}
        </div>
      </div>

      {job.topics?.length > 0 && (
        <div className="job-detail-section">
          <h3>Topics to Analyze</h3>
          <div className="topic-chips">
            {job.topics.map((topic, index) => (
              <span key={index} className="topic-chip">
                {topic}
              </span>
            ))}
          </div>
        </div>
      )}

      {job.status === 'failed' && job.error_message && (
        <div className="job-detail-section error-section">
          <h3>Error</h3>
          <div className="error-message">{job.error_message}</div>
        </div>
      )}

      {(job.status === 'pending' || job.status === 'processing') && (
        <div className="job-detail-section info-section">
          <p>
            {job.status === 'pending'
              ? '⏳ Job is queued and will start processing soon...'
              : '⚙️ Job is currently being processed...'}
          </p>
          <p>
            <small>This page will auto-refresh every 3 seconds</small>
          </p>
        </div>
      )}

      {job.status === 'completed' && job.transcript && (
        <>
          <div className="job-detail-section">
            <h3>Transcript</h3>
            <div className="transcript-box">{job.transcript}</div>
          </div>

          {job.analysis_result && (
            <div className="job-detail-section">
              <h3>Analysis Results</h3>

              <div className="analysis-summary">
                <div className="score-box">
                  <div className="score-label">Overall Score</div>
                  <div className="score-value">
                    {(job.analysis_result.overall_score * 100).toFixed(0)}%
                  </div>
                </div>
                <div className="summary-text">
                  {job.analysis_result.summary}
                </div>
              </div>

              <h4>Topic Coverage Breakdown</h4>
              {job.analysis_result.topics_analysis.map((topicAnalysis, index) => (
                <div key={index} className="topic-analysis-card">
                  <div className="topic-analysis-header">
                    <h5>
                      {topicAnalysis.covered ? '✅' : '❌'} {topicAnalysis.topic}
                    </h5>
                    <span className="coverage-score">
                      {(topicAnalysis.coverage_score * 100).toFixed(0)}%
                    </span>
                  </div>
                  <p className="explanation">{topicAnalysis.explanation}</p>
                  {topicAnalysis.relevant_excerpts &&
                    topicAnalysis.relevant_excerpts.length > 0 && (
                      <div className="excerpts">
                        <strong>Relevant excerpts:</strong>
                        {topicAnalysis.relevant_excerpts.map((excerpt, idx) => (
                          <div key={idx} className="excerpt">
                            "{excerpt}"
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default JobDetail;
