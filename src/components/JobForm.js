/**
 * Job Submission Form Component
 * Allows users to submit videos for analysis
 */

import React, { useState } from 'react';
import { createJob } from '../services/api';

const JobForm = ({ onJobCreated }) => {
  const [videoUrl, setVideoUrl] = useState('');
  const [topicInput, setTopicInput] = useState('');
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAddTopic = (e) => {
    e.preventDefault();
    const trimmed = topicInput.trim();

    if (trimmed && !topics.includes(trimmed)) {
      setTopics([...topics, trimmed]);
      setTopicInput('');
    }
  };

  const handleRemoveTopic = (topicToRemove) => {
    setTopics(topics.filter((topic) => topic !== topicToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!videoUrl.trim()) {
      setError('Please enter a video URL');
      return;
    }

    if (topics.length === 0) {
      setError('Please add at least one topic');
      return;
    }

    setLoading(true);

    try {
      const job = await createJob(videoUrl, topics);

      // Reset form
      setVideoUrl('');
      setTopics([]);
      setTopicInput('');

      // Notify parent
      if (onJobCreated) {
        onJobCreated(job);
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="job-form-container">
      <h2>Create Analysis Job</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="videoUrl">Video URL</label>
          <input
            type="text"
            id="videoUrl"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="https://s3.amazonaws.com/bucket/video.mp4"
            disabled={loading}
          />
          <small>Enter the URL of the video to analyze (S3, YouTube, etc.)</small>
        </div>

        <div className="form-group">
          <label htmlFor="topic">Topics to Analyze</label>
          <div className="topic-input-group">
            <input
              type="text"
              id="topic"
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              placeholder="Enter a topic and press Add"
              disabled={loading}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAddTopic(e);
                }
              }}
            />
            <button
              type="button"
              onClick={handleAddTopic}
              className="btn-secondary"
              disabled={loading || !topicInput.trim()}
            >
              Add
            </button>
          </div>
          <small>Add topics you want the video to cover (e.g., "Python basics")</small>
        </div>

        {topics.length > 0 && (
          <div className="topics-list">
            <strong>Topics ({topics.length}):</strong>
            <div className="topic-chips">
              {topics.map((topic, index) => (
                <span key={index} className="topic-chip">
                  {topic}
                  <button
                    type="button"
                    onClick={() => handleRemoveTopic(topic)}
                    className="remove-topic"
                    disabled={loading}
                    aria-label="Remove topic"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Creating Job...' : 'Submit for Analysis'}
        </button>
      </form>
    </div>
  );
};

export default JobForm;
