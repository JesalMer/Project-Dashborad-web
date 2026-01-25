import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Access the environment variable
  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  // Function to fetch data
  const fetchProjectDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      // UPDATED: Using the environment variable here
      const response = await fetch(`${API_BASE}/api/project-details`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      setProject(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 1. Call API on page load
  useEffect(() => {
    fetchProjectDetails();
  }, []);

  return (
    <div className="app-container">
      <h1>Project Dashboard</h1>
      
      <button onClick={fetchProjectDetails} disabled={loading}>
        {loading ? 'Refreshing...' : 'Refresh Project'}
      </button>

      {/* ERROR STATE */}
      {error && <p className="error-text">Error: {error}</p>}

      {/* 1. LOADING STATE (SKELETON) */}
      {loading && (
        <div className="skeleton-card">
          <div className="skeleton-header">
            <div className="skeleton skeleton-badge"></div>
            <div className="skeleton skeleton-id"></div>
          </div>
          <div className="skeleton skeleton-title"></div>
          <div className="skeleton skeleton-text"></div>
          <div className="skeleton skeleton-text"></div>
          <div className="skeleton skeleton-text short"></div>
          <div className="skeleton-tags">
            <div className="skeleton skeleton-tag"></div>
            <div className="skeleton skeleton-tag"></div>
            <div className="skeleton skeleton-tag"></div>
          </div>
        </div>
      )}

      {/* 2. REAL DATA CARD */}
      {!loading && !error && project && (
        <div className="project-card">
          <div className="card-header">
            <span className={`status-badge ${project.data.status.toLowerCase()}`}>
              {project.data.status}
            </span>
            <span className="project-id">ID: #{project.data.id}</span>
          </div>
          
          <h2>{project.title}</h2>
          <p className="description">{project.description}</p>
          
          <div className="tags-container">
            {project.data.tags.map((tag, index) => (
              <span key={index} className="tag">#{tag}</span>
            ))}
          </div>

          <div className="card-footer">
            <p>Created: {new Date(project.data.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App